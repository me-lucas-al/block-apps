variable "sending_domain" {
  description = "Domínio remetente verificado no SES, por exemplo blockapps.exemplo.com."
  type        = string
}

variable "cloudflare_zone_id" {
  description = "ID da zona da Cloudflare onde os registros de e-mail são criados."
  type        = string
}
