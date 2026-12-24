resource "azurerm_resource_group" "main" {
  name     = var.resource_group_name
  location = var.location
  tags     = var.tags
}

resource "azurerm_container_registry" "main" {
  name                = var.acr_name
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  sku                 = "Basic"
  admin_enabled       = false
  tags                = var.tags
}

resource "azurerm_log_analytics_workspace" "main" {
  name                = "law-techgenix-marketing"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  sku                 = "PerGB2018"
  retention_in_days   = 30
  tags                = var.tags
}

resource "azurerm_container_app_environment" "main" {
  name                       = "cae-techgenix-marketing"
  resource_group_name        = azurerm_resource_group.main.name
  location                   = azurerm_resource_group.main.location
  log_analytics_workspace_id = azurerm_log_analytics_workspace.main.id
  tags                       = var.tags
}

# Standalone identity used by the Container App to pull from ACR (no admin credentials).
resource "azurerm_user_assigned_identity" "main" {
  name                = "id-techgenix-marketing"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  tags                = var.tags
}

resource "azurerm_role_assignment" "acr_pull" {
  scope                = azurerm_container_registry.main.id
  role_definition_name = "AcrPull"
  principal_id         = azurerm_user_assigned_identity.main.principal_id
  principal_type       = "ServicePrincipal"
}

resource "azurerm_container_app" "main" {
  name                         = "ca-techgenix-marketing"
  resource_group_name          = azurerm_resource_group.main.name
  container_app_environment_id = azurerm_container_app_environment.main.id
  revision_mode                = "Single"
  tags                         = var.tags

  identity {
    type         = "UserAssigned"
    identity_ids = [azurerm_user_assigned_identity.main.id]
  }

  registry {
    server   = azurerm_container_registry.main.login_server
    identity = azurerm_user_assigned_identity.main.id
  }

  ingress {
    external_enabled           = true
    target_port                = var.target_port
    allow_insecure_connections = false

    traffic_weight {
      latest_revision = true
      percentage      = 100
    }
  }

  template {
    min_replicas = 1
    max_replicas = 3

    container {
      name   = "techgenix-web"
      image  = var.container_image
      cpu    = 0.25
      memory = "0.5Gi"

      # Uses "/" for compatibility with both existing and updated images; switch to "/healthz" after deploying the updated nginx.conf.
      readiness_probe {
        transport               = "HTTP"
        port                    = var.target_port
        path                    = "/"
        interval_seconds        = 15
        timeout                 = 3
        failure_count_threshold = 3
      }

      liveness_probe {
        transport               = "HTTP"
        port                    = var.target_port
        path                    = "/"
        interval_seconds        = 30
        timeout                 = 3
        failure_count_threshold = 3
      }
    }
  }

  # CI/CD pushes new image tags and custom domains are bound out-of-band; don't let Terraform revert them.
  lifecycle {
    ignore_changes = [
      template[0].container[0].image,
      ingress[0].custom_domain,
    ]
  }

  # Wait for AcrPull so Azure's image-pull validation doesn't fail before RBAC propagates.
  depends_on = [azurerm_role_assignment.acr_pull]
}
