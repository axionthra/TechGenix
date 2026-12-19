Provision a complete, self-contained Azure infrastructure stack for a new marketing website named **TechGenix** using **Terraform** (`azurerm` provider). Create **all** resources fresh inside a **new Resource Group**—do not reuse any existing Resource Groups, registries, or environments.

### 0. Azure Subscription Target
- **Subscription Name:** `Axionethra`
- **Subscription ID:** `40edc034-6f85-49ce-b2aa-fb31b739c9f5`
- Configure the `azurerm` provider block to target `subscription_id = "40edc034-6f85-49ce-b2aa-fb31b739c9f5"` explicitly, and ensure `az account set --subscription "40edc034-6f85-49ce-b2aa-fb31b739c9f5"` is run before executing `terraform init` / `terraform plan`.

### 1. New Resources to Define in Terraform (All in New Resource Group)
Create clean, modular Terraform files (`providers.tf`, `variables.tf`, `main.tf`, `outputs.tf`, `terraform.tfvars.example`) defining:
- **Resource Group (`azurerm_resource_group`):** Create `rg-techgenix-marketing` in `var.location` (default `eastus`).
- **Azure Container Registry (`azurerm_container_registry`):** Create a Basic-tier ACR (e.g., `acrtechgenixmarketing`, `admin_enabled = false`) inside `rg-techgenix-marketing`.
- **Log Analytics Workspace (`azurerm_log_analytics_workspace`):** Create `law-techgenix-marketing` (`PerGB2018`, 30-day retention) inside `rg-techgenix-marketing`.
- **Azure Container Apps Environment (`azurerm_container_app_environment`):** Create `cae-techgenix-marketing` inside `rg-techgenix-marketing`, linked to `law-techgenix-marketing`.
- **Azure Container App (`azurerm_container_app`):** Create `ca-techgenix-marketing` inside `rg-techgenix-marketing`, bound to `cae-techgenix-marketing`.

### 2. Identity & Security (Standalone Managed Identity)
- **User-Assigned Managed Identity (`azurerm_user_assigned_identity`):** Create `id-techgenix-marketing` in `rg-techgenix-marketing` rather than using a system-assigned identity or ACR admin credentials.
- **RBAC Role Assignment (`azurerm_role_assignment`):** Assign the **`AcrPull`** role to `id-techgenix-marketing.principal_id` scoped to `azurerm_container_registry.main.id`.
- **Container App Binding:**
  - Attach `id-techgenix-marketing.id` via the `identity` block (`type = "UserAssigned"`).
  - Configure the `registry` block on `ca-techgenix-marketing` with `server = azurerm_container_registry.main.login_server` and `identity = azurerm_user_assigned_identity.main.id`.
  - Add an explicit `depends_on = [azurerm_role_assignment.acr_pull]` on `azurerm_container_app.main` so Azure does not fail image pull validation before RBAC propagates.

### 3. Container App Configuration
- **Ingress:** `external_enabled = true`, `target_port = 3000` (configurable via `var.target_port` for Next.js vs. port `80` for Nginx), `allow_insecure_connections = false` (HTTPS redirect enabled), and `traffic_weight` set to 100% on `latest_revision = true`.
- **Scaling & Resources:** `cpu = 0.25`, `memory = "0.5Gi"`, `min_replicas = 1`, `max_replicas = 3`.
- **Image Variable:** Default `var.container_image` to `"mcr.microsoft.com/azuredocs/containerapps-helloworld:latest"` for initial bootstrap, with a `lifecycle { ignore_changes = [template[0].container[0].image] }` option (or variable override) so CI/CD image tag updates do not drift from Terraform state.

### 4. Outputs & Execution Rules
1. Output the Resource Group name, ACR login server, Managed Identity client/principal IDs, and the live Container App HTTPS FQDN (`https://${azurerm_container_app.main.ingress[0].fqdn}`).
2. Apply consistent resource tags (`project = "TechGenix"`, `environment = "production"`, `managed_by = "terraform"`).
3. Generate the Terraform files first, run `terraform fmt` and `terraform validate`, and ask for confirmation of my target Azure region before running `terraform apply`.