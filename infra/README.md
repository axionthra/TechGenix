# TechGenix Azure infrastructure

Terraform for hosting the TechGenix marketing site on Azure Container Apps, in a new
resource group `rg-techgenix-marketing` in the Axionethra subscription.

## What it creates

| Resource | Name |
|---|---|
| Resource group | `rg-techgenix-marketing` |
| Container registry (Basic, admin off) | `acrtechgenixmarketing` |
| Log Analytics workspace (30 days) | `law-techgenix-marketing` |
| Container Apps environment | `cae-techgenix-marketing` |
| User-assigned identity with AcrPull | `id-techgenix-marketing` |
| Container App (HTTPS, 1-3 replicas, 0.25 vCPU / 0.5 GiB) | `ca-techgenix-marketing` |

## Run (PowerShell, from this folder)

```powershell
az login
az account set --subscription "40edc034-6f85-49ce-b2aa-fb31b739c9f5"
Copy-Item terraform.tfvars.example terraform.tfvars   # confirm region first
terraform init
terraform plan -out tg.tfplan
terraform apply tg.tfplan                            # only after reviewing the plan
```

Your account needs Owner (or User Access Administrator) on the subscription to create the AcrPull role assignment.

## Notes

- State is kept locally in `terraform.tfstate` (git-ignored). Keep that file safe, or move to a remote backend.
- `target_port`: 80 for the bootstrap hello-world image and Nginx, 3000 for Next.js.
- Terraform ignores image changes after creation so CI/CD can deploy new tags.
- `min_replicas = 1` keeps one copy always running, which has a monthly cost.
