// Images
import GustoLogo from "@/assets/images/Gusto-logo.svg";
import AdpLogo from "@/assets/images/ADP-logo.svg";
import PaychexLogo from "@/assets/images/Paychex-logo.svg";
import XeroLogo from "@/assets/images/Xero-logo.svg";
import HubspotLogo from "@/assets/images/Hubspot-logo.svg";
import MailchimpLogo from "@/assets/images/Mailchimp-logo.svg";
import MonkeyLogo from "@/assets/images/Monkey-logo.svg";
import QuikcbookLogo from "@/assets/images/Quikcbook-logo.svg";
import SquareLogo from "@/assets/images/Square-logo.svg";
import Salseforce from "@/assets/images/Salsefore-Integration.svg";
import Zendesk from "@/assets/images/Zendesk-Integration.svg";
import Pipedrive from "@/assets/images/Pipedrive-Integration.svg";
import Stripe from "@/assets/images/Stripe-Integration.svg";
import Google from "@/assets/images/Google-Integration.svg";
import Microsoft from "@/assets/images/Microsoft-Integration.svg";

export const integrationSection = [
  {
      title: "All Integration",
  },
  {
    title: "Payroll",
    sections: [
      {
        logo: AdpLogo,
        name: "ADP Workforce",
        info: "Payroll",
        paragraph: "Syncs employee and payroll data automatically. Reduces manual work and errors. Improves HR and payroll efficiency.",
      },
      {
        logo: GustoLogo,
        name: "Gusto",
        info: "Payroll",
        paragraph: "Simplifies payroll, benefits, and tax management. Keeps employee data consistent. Saves time on administrative tasks.",
      },
      {
        logo: XeroLogo,
        name: "Xero",
        info: "Payroll",
        paragraph: "Connects payroll with accounting seamlessly. Ensures accurate financial records. Makes reconciliation faster and easier.",
      },
      {
        logo: PaychexLogo,
        name: "Paychex",
        info: "Payroll",
        paragraph: "Centralizes payroll and HR data. Supports compliance and accuracy. Boosts overall operational efficiency.",
      },
    ],
  },

  {
    title: "Accounting ",
    sections: [
      {
        logo: AdpLogo,
        name: "ADP",
        info: "Accounting",
        paragraph: "Syncs employee and payroll data automatically. Reduces manual work and errors. Improves HR and payroll efficiency.",
      },
      {
        logo: SquareLogo,
        name: "Square",
        info: "Accounting",
        paragraph: "Simplifies payroll, benefits, and tax management. Keeps employee data consistent. Saves time on administrative tasks.",
      },
      {
        logo: XeroLogo,
        name: "Xero",
        info: "Accounting",
        paragraph: "Connects payroll with accounting seamlessly. Ensures accurate financial records. Makes reconciliation faster and easier.",
      },
      {
        logo: QuikcbookLogo,
        name: "Quick Books",
        info: "Accounting",
        paragraph: "Centralizes payroll and HR data. Supports compliance and accuracy. Boosts overall operational efficiency.",
      },
    ],
  },

  {
    title: "Marketing",
    sections: [
      {
        logo: MailchimpLogo,
        name: "Mailchimp",
        info: "Marketing",
        paragraph: "Syncs employee and payroll data automatically. Reduces manual work and errors. Improves HR and payroll efficiency.",
      },
      {
        logo: MonkeyLogo,
        name: "Survey Monkey",
        info: "Marketing",
        paragraph: "Simplifies payroll, benefits, and tax management.  Keeps employee data consistent. Saves time on administrative tasks.",
      },
    ],
  },

  {
    title: "CRM",
    sections: [
      {
        logo: HubspotLogo,
        name: "Hubspot",
        info: "CRM",
        paragraph: "Syncs employee and payroll data automatically. Reduces manual work and errors. Improves HR and payroll efficiency.",
      },
      {
        logo: Salseforce,
        name: "Salesforce",
        info: "CRM",
        paragraph: "Simplifies payroll, benefits, and tax management.  Keeps employee data consistent. Saves time on administrative tasks.",
      },
      {
        logo: Zendesk,
        name: "Zendesk",
        info: "CRM",
        paragraph: "Simplifies payroll, benefits, and tax management. Keeps employee data consistent. Saves time on administrative tasks.",
      },
      {
        logo: Pipedrive,
        name: "Pipedrive",
        info: "CRM",
        paragraph: "Simplifies payroll, benefits, and tax management.  Keeps employee data consistent. Saves time on administrative tasks.",
      },
    ],
  },

  {
    title: "Payment System",
    sections: [
      {
        logo: Stripe,
        name: "Stripe",
        info: "Payment System",
        paragraph: "Simplifies payroll, benefits, and tax management. Keeps employee data consistent. Saves time on administrative tasks.",
      },
    ],
  },

  {
    title: "SSO",
    sections: [
      {
        logo: Google,
        name: "Google",
        info: "SSO",
        paragraph: "Simplifies payroll, benefits, and tax management. Keeps employee data consistent. Saves time on administrative tasks.",
      },
      {
        logo: Microsoft,
        name: "Microsoft",
        info: "SSO",
        paragraph: "Simplifies payroll, benefits, and tax management. Keeps employee data consistent. Saves time on administrative tasks.",
      },
    ],
  },
];
