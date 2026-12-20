export const publicPages = [
    {
        path: '/features',
        title: 'Features',
        sections: [
            ['Herd and health records', 'Track cattle by tag, breed and status. Record treatments, health checks and vaccination due dates.'],
            ['Milk, inventory and finance', 'Log morning and evening milk production, track supply levels and record farm income and expenses.'],
            ['Staff and tasks', 'Assign work and track progress. Staff see the tools available to their role.']
        ],
        link: { to: '/register', label: 'Set up your farm' }
    },
    {
        path: '/pricing',
        title: 'Pricing',
        sections: [['Pricing inquiries', 'Contact us for current pricing and availability.']],
        link: { to: '/contact', label: 'Ask about pricing' }
    },
    {
        path: '/testimonials',
        title: 'Testimonials',
        sections: [['Share your experience', 'Tell us how you use CattleFarm and what would make it more useful for your team.']],
        link: { to: '/contact', label: 'Share feedback' }
    },
    {
        path: '/faq',
        title: 'Frequently asked questions',
        sections: [
            ['How do I set up a farm?', 'Register with your farm name, then sign in and use Farm Details to update your profile.'],
            ['How do staff get access?', 'A farm Admin can create staff accounts from the Staff page and assign a role.'],
            ['How do I record milk production?', 'Open Milk, add a record, then select the cow, date and morning or evening session.']
        ],
        link: { to: '/contact', label: 'Ask us a question' }
    },
    {
        path: '/blog',
        title: 'Blog',
        sections: [['Set up your first farm records', 'Start by registering each animal with its own tag. Add existing health records, then set up staff accounts and assign work from the Task Board.']],
        link: { to: '/features', label: 'Explore farm management features' }
    },
    {
        path: '/privacy',
        title: 'Privacy Policy',
        sections: [['Privacy inquiries', 'Contact us for the applicable privacy policy or to ask about your farm or account data.']],
        link: { to: '/contact', label: 'Contact us about privacy' }
    },
    {
        path: '/terms',
        title: 'Terms of Service',
        sections: [['Service terms inquiries', 'Contact us for the service terms applicable to your account.']],
        link: { to: '/contact', label: 'Request the service terms' }
    },
    {
        path: '/cookie',
        title: 'Cookie Policy',
        sections: [['Sign-in storage', 'The app stores your sign-in session and account details in browser local storage. Signing out clears those entries from this browser.']],
        link: { to: '/contact', label: 'Ask about browser storage' }
    }
];
