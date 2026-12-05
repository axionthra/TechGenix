terraform {
  required_version = ">= 1.6.0"

  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 4.0"
    }
  }
}

# Target: "Axionethra" subscription. Run this first on your machine:
#   az account set --subscription "40edc034-6f85-49ce-b2aa-fb31b739c9f5"
provider "azurerm" {
  features {}
  subscription_id = "40edc034-6f85-49ce-b2aa-fb31b739c9f5"
}
