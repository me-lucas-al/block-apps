output "identity_arn" {
  description = "ARN da identidade do SES usada pelo Cognito."
  value       = aws_ses_domain_identity.sending_domain.arn
}
