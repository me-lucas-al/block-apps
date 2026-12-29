output "identity_arn" {
  description = "ARN da identidade do SES usada pelo Cognito."
  value       = aws_ses_domain_identity.sending_domain.arn

  depends_on = [aws_ses_identity_policy.cognito_sends_email]
}
