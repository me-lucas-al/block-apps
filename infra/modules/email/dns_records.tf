locals {
  bounce_domain = "mail.${var.sending_domain}"
}

resource "cloudflare_dns_record" "ownership" {
  zone_id = var.cloudflare_zone_id
  name    = "_amazonses.${var.sending_domain}"
  type    = "TXT"
  content = "\"${aws_ses_domain_identity.sending_domain.verification_token}\""
  ttl     = 300
}

resource "cloudflare_dns_record" "dkim" {
  count   = 3
  zone_id = var.cloudflare_zone_id
  name    = "${aws_ses_domain_dkim.sending_domain.dkim_tokens[count.index]}._domainkey.${var.sending_domain}"
  type    = "CNAME"
  content = "${aws_ses_domain_dkim.sending_domain.dkim_tokens[count.index]}.dkim.amazonses.com"
  ttl     = 300
  proxied = false
}

resource "cloudflare_dns_record" "bounce_mx" {
  zone_id  = var.cloudflare_zone_id
  name     = local.bounce_domain
  type     = "MX"
  content  = "feedback-smtp.${data.aws_region.current.region}.amazonses.com"
  priority = 10
  ttl      = 300
}

resource "cloudflare_dns_record" "bounce_spf" {
  zone_id = var.cloudflare_zone_id
  name    = local.bounce_domain
  type    = "TXT"
  content = "\"v=spf1 include:amazonses.com ~all\""
  ttl     = 300
}

resource "cloudflare_dns_record" "dmarc" {
  zone_id = var.cloudflare_zone_id
  name    = "_dmarc.${var.sending_domain}"
  type    = "TXT"
  content = "\"v=DMARC1; p=quarantine;\""
  ttl     = 300
}
