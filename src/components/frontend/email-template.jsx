import {
  Body,
  Container,
  Head,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import Image from "next/image";
import React from "react";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const EmailTemplate = ({
  name = "",
  redirectUrl = "/login",
  linkText = "Click Here",
  description = "",
  // subject = ""
}) => (
  <Html>
    <Head />
    <Preview>
      Complete Your Account Onboarding with OH E-Mart
    </Preview>
    <Body style={styles.main}>
      <Container style={styles.container}>
        <Image
          src={`${baseUrl}/static/github.png`}
          width={32}
          height={32}
          unoptimized={true}
          alt="Github Logo"
          className={styles.logo}
        />

        <Text style={styles.title}>{linkText}</Text>

        <Section style={styles.section}>
          <Text style={styles.text}>
            Hey <strong>{name}</strong>,
          </Text>

          <Text style={styles.text}>
            {description}
          </Text>

          <Link style={styles.button} href={`${baseUrl}/${redirectUrl}`}>
            {linkText}
          </Link>
        </Section>

        <Text style={styles.links}>
          <Link style={styles.link} href={`${baseUrl}/security-log`}>
            Your security audit log
          </Link>{" "}
          |{" "}
          <Link style={styles.link} href={`${baseUrl}/support`}>
            Contact support
          </Link>
        </Text>

        <Text style={styles.footer}>
          Auth System by OH E-Mart.
        </Text>
      </Container>
    </Body>
  </Html>
);

// Styles
const styles = {
  main: {
    backgroundColor: "#f5f5f5",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  },
  logo: {
    display: "block",
    margin: "0 auto",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    margin: "20px 0",
  },
  section: {
    textAlign: "center",
    margin: "20px 0",
  },
  text: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "20px",
  },
  button: {
    display: "inline-block",
    padding: "10px 20px",
    backgroundColor: "#007BFF",
    color: "#ffffff",
    textDecoration: "none",
    borderRadius: "5px",
    fontSize: "16px",
    fontWeight: "bold",
  },
  links: {
    fontSize: "14px",
    color: "#555",
    textAlign: "center",
    marginTop: "20px",
  },
  link: {
    color: "#007BFF",
    textDecoration: "none",
  },
  footer: {
    fontSize: "14px",
    color: "#888",
    textAlign: "center",
    marginTop: "30px",
  },
};

export default EmailTemplate;
