variable "domain_name" {
  description = "Hostname coberto pelo certificado, por exemplo api.exemplo.com."
  type        = string
}

variable "cloudflare_zone_id" {
  description = "ID da zona da Cloudflare onde o registro de validação é criado."
  type        = string
}
