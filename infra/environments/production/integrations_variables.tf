variable "google_client_id" {
  description = "ID do cliente OAuth do Google (vazio desliga o login com Google)."
  type        = string
  default     = ""
}

variable "google_client_secret" {
  description = "Chave secreta do cliente OAuth do Google. Passe por TF_VAR_google_client_secret."
  type        = string
  default     = ""
  sensitive   = true
}

variable "extension_ids" {
  description = "Lista de IDs das extensões Chromium autorizadas para login OAuth."
  type        = list(string)
  default     = []
}

variable "firefox_redirect_urls" {
  description = "URLs de retorno da extensão do Firefox autorizadas para login OAuth (com barra final)."
  type        = list(string)
  default     = []
}

variable "send_email_with_ses" {
  description = "Envia os e-mails do Cognito pelo SES. Ligue só depois que a AWS tirar a conta do sandbox do SES; antes disso os usuários não recebem nada."
  type        = bool
  default     = false
}

variable "budget_limit_usd" {
  description = "Limite do orçamento mensal em USD no AWS Budgets."
  type        = number
  default     = 10
}

variable "alarm_email" {
  description = "E-mail que recebe os alarmes do CloudWatch e os avisos de orçamento."
  type        = string
}
