const refundPolicy = {
    slug: 'refund-policy',
    navTitle: 'Refund policy',
    title: 'Refund & Cancellation Policy',
    updated: 'Last updated: July 01, 2026',
    intro: [
        'At GuardsPro, we prioritize clarity and fairness in billing. By subscribing to our services, you agree to the terms of this Refund & Cancellation Policy.',
    ],
    sections: [
        {
            id: 'free-trial',
            heading: '1. Free Trial',
            paragraphs: [
                'New accounts may be eligible for a free trial period as specified at the time of sign-up. During the trial, you may use GuardsPro services at no cost.',
                'It is <your (Super Admin’s) sole responsibility> to cancel the subscription before the trial ends if you do not wish to continue. Failure to cancel before the trial expiration will result in automatic billing of your default payment method for the applicable subscription plan. <GuardsPro is not responsible for charges incurred due to failure to cancel on time, and any such charges are non-refundable.>',
            ],
        },
        {
            id: 'subscriptions-billing',
            heading: '2. Paid Subscriptions and Billing',
            paragraphs: [
                'All subscription fees—including monthly, annual, and add-on modules—are billed in advance and are non-cancellable and non-refundable, except where otherwise required by applicable law.',
                'The Super Admin of the account is solely responsible for managing their subscription, including cancelling, pausing, or modifying add-ons before the next billing cycle, and GuardsPro will not be held liable for any charges incurred due to failure to manage subscription settings in a timely manner.',
                'Prorated credits may be applied at GuardsPro’s sole discretion when upgrading or downgrading plans. Additional active users beyond the minimum of three included in your base plan, as well as any add-on modules you activate, will be billed according to GuardsPro’s then-current pricing structure.',
                'All charges are final, and no refunds will be provided for partial billing periods, unused features, or overpayments.',
            ],
        },
        {
            id: 'cancellations',
            heading: '3. Cancellations',
            paragraphs: [
                'Subscriptions can only be cancelled or paused through the Super Admin’s account settings. For security and account integrity, cancellation actions must be performed directly by the Super Admin. Support staff may provide guidance but cannot execute cancellations on behalf of the account owner.',
                'If account access is unavailable and no other method exists to cancel the subscription, a formal cancellation request must be submitted from the registered Super Admin email to support@guardspro.com. GuardsPro reserves the right to reject any cancellation request not initiated by the designated Super Admin.',
                'Cancelling a subscription stops future billing only; all prior charges remain final and non-refundable. GuardsPro is not responsible for any delays, losses, or disputes that result from the failure to cancel or pause a subscription in a timely manner.',
            ],
        },
        {
            id: '4. Refunds',
            heading: '4. Refunds',
            paragraphs: [
                'All payments are final, and GuardsPro does not provide refunds under any circumstances. It is the sole responsibility of the Account Owner to manage their subscription, including monitoring payment methods, add-ons, and user accounts. GuardsPro shall not be held liable for any charges incurred due to failure to properly manage the account.',
            ],
        },
        {
            id: 'limitation-of-liability',
            heading: '5. Limitation of Liability',
            content: [
                'To the maximum extent permitted by law, GuardsPro shall not be liable for:',
                {
                    type: 'list',
                    listType: 'disc',
                    items: [
                        'Direct, indirect, incidental, consequential, or punitive damages related to subscription billing, cancellations, or refunds.',
                        'Any claims, losses, or disputes resulting from failure to cancel, pause, or manage a subscription.',
                        'Any overcharges, missed cancellations, or disputes with third-party payment processors.',
                    ],
                },
                'The customer bears full responsibility for monitoring subscriptions, payment methods, and usage of add-ons.',
            ],
        },
        {
            id: 'contact-us',
            heading: '6. Contact',
            paragraphs: [
                'For all questions regarding billing, subscription management, or this policy, contact:  <a href="mailto:support@guardspro.com">support@guardspro.com</a>',
            ],
        },
    ],
}

export default refundPolicy