output "resource_group_name" {
  description = "Name of the TechGenix marketing resource group."
  value       = azurerm_resource_group.main.name
}

output "acr_login_server" {
  description = "Login server hostname for the Azure Container Registry."
  value       = azurerm_container_registry.main.login_server
}

output "managed_identity_client_id" {
  description = "Client ID of the user-assigned managed identity used for AcrPull."
  value       = azurerm_user_assigned_identity.main.client_id
}

output "managed_identity_principal_id" {
  description = "Principal ID of the user-assigned managed identity used for AcrPull."
  value       = azurerm_user_assigned_identity.main.principal_id
}

output "container_app_url" {
  description = "Default HTTPS URL of the Azure Container App."
  value       = "https://${azurerm_container_app.main.ingress[0].fqdn}"
}
