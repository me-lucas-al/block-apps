variable "send_branded_emails" {
  description = "Troca os e-mails de código do Cognito pelos do Block Apps. Só funciona com envio pelo SES."
  type        = bool
  default     = false
}

variable "public_site_url" {
  description = "Endereço público do site, de onde os e-mails carregam o logo."
  type        = string
  default     = ""
}
