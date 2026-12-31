locals {
  name_prefix = "block-apps-production"

  site_host  = "blockapps.${var.root_domain}"
  admin_host = "admin.${local.site_host}"
  api_host   = "api.${local.site_host}"
  auth_host  = "auth.${local.site_host}"

  tags = {
    Project     = "block-apps"
    Environment = "production"
    ManagedBy   = "terraform"
  }
}
