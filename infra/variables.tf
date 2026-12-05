variable "location" {
  description = "Azure region for all resources. Confirm before apply."
  type        = string
  default     = "eastus"
}

variable "resource_group_name" {
  description = "Name of the new resource group."
  type        = string
  default     = "rg-techgenix-marketing"
}

variable "acr_name" {
  description = "Container registry name. Must be globally unique, 5-50 lowercase letters and digits."
  type        = string
  default     = "acrtechgenixmarketing"

  validation {
    condition     = can(regex("^[a-z0-9]{5,50}$", var.acr_name))
    error_message = "acr_name must be 5-50 lowercase letters or digits."
  }
}

variable "container_image" {
  description = "Initial container image. CI/CD replaces the image later; Terraform ignores image changes after creation."
  type        = string
  default     = "mcr.microsoft.com/azuredocs/containerapps-helloworld:latest"
}

variable "target_port" {
  description = "Port the container listens on: 3000 for Next.js, 80 for Nginx or the bootstrap hello-world image."
  type        = number
  default     = 3000
}

variable "tags" {
  description = "Tags applied to every resource."
  type        = map(string)
  default = {
    project     = "TechGenix"
    environment = "production"
    managed_by  = "terraform"
  }
}
