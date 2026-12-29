output "release_role_arn" {
  description = "Valor do secret AWS_ROLE_ARN no environment production do GitHub."
  value       = aws_iam_role.release.arn
}
