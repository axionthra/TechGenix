# TechGenix website: manual deployment guide

How to set up and release the TechGenix marketing website on Azure by hand, from Windows PowerShell.
No secrets live in this document. You sign in with your own Azure account each time.

## What's where

| Item | Value |
|---|---|
| Azure subscription | Axionethra (`<subscription-id>`, also in `infra\providers.tf`) |
| Region | East US (`eastus`) |
| Resource group | `rg-techgenix-marketing` |
| Container registry | `acrtechgenixmarketing` (`acrtechgenixmarketing.azurecr.io`) |
| Container app | `ca-techgenix-marketing` |
| Image name | `techgenix-web` (tags `v1`, `v2`, ...) |
| Site address | `https://ca-techgenix-marketing.thankfulpond-29855a8a.eastus.azurecontainerapps.io` |
| Local folder | `C:\TechGenix` (site files, `Dockerfile`, `nginx.conf`) |
| Infrastructure code | `C:\TechGenix\infra` (Terraform) |

---

## 1. Prerequisites (once per PC)

1. **Azure CLI**: `winget install Microsoft.AzureCLI`
2. **Terraform**: `winget install Hashicorp.Terraform`
3. Close and reopen PowerShell, then check both work:
   ```powershell
   az version
   terraform -version
   ```
4. **Sign in** (your organization uses MFA, so name the tenant):
   ```powershell
   az login --tenant <tenant-id>
   az account set --subscription "<subscription-id>"
   az account show --output table
   ```
   The last command should show **Axionethra**. To find the tenant ID, open the Azure portal, search "Microsoft Entra ID", and copy **Tenant ID** from the overview page.

Your account needs **Owner** (or Contributor plus User Access Administrator) on the subscription for the one-time setup. Releases only need Contributor on the resource group.

---

## 2. One-time infrastructure setup (already done 5 Dec 2026)

Only repeat this to rebuild from scratch or to change the infrastructure.

```powershell
cd C:\TechGenix\infra
Copy-Item terraform.tfvars.example terraform.tfvars   # skip if it already exists
terraform init
terraform plan -out tg.tfplan | Tee-Object plan.txt
```

Read the last line of the plan. A first build says **"7 to add, 0 to change, 0 to destroy"**. If it says anything will be destroyed, stop and ask before continuing.

```powershell
terraform apply tg.tfplan | Tee-Object apply.txt
```

It takes 3 to 5 minutes and prints the registry, app address and resource group at the end.

> **Keep `C:\TechGenix\infra\terraform.tfstate` safe.** It is Terraform's record of what it built. It is not in Git. If it's lost, Terraform can't manage these resources any more. Back it up somewhere private (it is not a password, but don't share it publicly).

---

## 3. Releasing a new version of the site (every time)

Pick the next version number. If the site is on `v1`, the next release is `v2`.

**Step 1: build the image in Azure** (about 2 minutes, no Docker needed on your PC)
```powershell
cd C:\TechGenix
az acr build --registry acrtechgenixmarketing --image techgenix-web:v2 .
```
Wait for **"Run ID ... was successful"**.

**Step 2: switch the live app to the new version**
```powershell
az containerapp update -n ca-techgenix-marketing -g rg-techgenix-marketing `
  --image acrtechgenixmarketing.azurecr.io/techgenix-web:v2
```

**Step 3: check the site**
- Open the site address in a private browser window and click through Home, About and Credits.
- Confirm the app is running the new version:
  ```powershell
  az containerapp revision list -n ca-techgenix-marketing -g rg-techgenix-marketing `
    --query "[].{revision:name, active:properties.active, image:properties.template.containers[0].image, health:properties.healthState}" -o table
  ```
  The active revision should show `techgenix-web:v2` and health `Healthy`.

Write down the version you released and the date.

---

## 4. Rolling back

If the new version has a problem, point the app back at the previous tag. Images are never deleted on release, so old versions stay available.

```powershell
# See which versions exist (newest first)
az acr repository show-tags --name acrtechgenixmarketing --repository techgenix-web --orderby time_desc -o table

# Go back to the previous one, for example v1
az containerapp update -n ca-techgenix-marketing -g rg-techgenix-marketing `
  --image acrtechgenixmarketing.azurecr.io/techgenix-web:v1
```

The switch takes about a minute. Then check the site again as in step 3.

---

## 5. Troubleshooting

| Symptom | What it means | Fix |
|---|---|---|
| `AADSTS50076` or "Due to a configuration change made by your administrator... you must use multi-factor authentication" | Sign-in needs MFA for the tenant | `az login --tenant <tenant-id>`, complete the MFA prompt, then `az account set --subscription "<subscription-id>"` |
| "No subscriptions found" or wrong subscription shown | Signed in to the wrong tenant or subscription | Run the two sign-in commands above, then `az account show -o table` |
| Terraform: registry name `AlreadyInUse` / "not available" | Registry names are unique across all of Azure | In `infra\terraform.tfvars` set `acr_name = "acrtechgenixweb01"` (any 5-50 lowercase letters/digits), run plan and apply again, and use the new name in every command in this guide |
| Terraform: `AuthorizationFailed` on `azurerm_role_assignment` | Your account can't grant permissions | Ask a subscription Owner to give you Owner or User Access Administrator, then re-run plan and apply |
| `az acr build`: `TasksOperationsNotAllowed` | The subscription doesn't allow cloud builds | Install Docker Desktop, then: `az acr login -n acrtechgenixmarketing`, `docker build -t acrtechgenixmarketing.azurecr.io/techgenix-web:v2 .`, `docker push acrtechgenixmarketing.azurecr.io/techgenix-web:v2`, then continue with release step 2 |
| Site shows the old page | The browser cached it, or the update didn't finish | Hard refresh (Ctrl+F5), then check the revision list in release step 3 |
| Revision health `Unhealthy`, or the site returns an error | The image failed to start or pull | Roll back (section 4). Then check logs: `az containerapp logs show -n ca-techgenix-marketing -g rg-techgenix-marketing --tail 50` |
| Site loads but images or styles are missing | A file wasn't included in the image | New top-level files must be added to the `COPY` lines in `C:\TechGenix\Dockerfile` |

**Moving to the Next.js site later:** the Next.js version listens on port 3000, not 80. Change `target_port = 3000` in `infra\terraform.tfvars`, run plan and apply, and release the Next.js image in the same step. Doing only one of the two will take the site down until both match.

---

## 6. Cost and clean-up

- The setup keeps one copy of the site running at all times, plus a Basic registry and log storage. A rough estimate is **$15 to $25 a month** (not checked against current Azure pricing). Check actual spend in the Azure portal under **Cost Management** for `rg-techgenix-marketing`.
- To remove **everything** (the site goes offline and all stored images are deleted):
  ```powershell
  cd C:\TechGenix\infra
  terraform plan -destroy -out destroy.tfplan
  terraform apply destroy.tfplan
  ```
  The plan should say "0 to add, 0 to change, 7 to destroy". This can't be undone, though you can rebuild with section 2 and re-release with section 3.
