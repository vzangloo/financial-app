export const siteData = {
  site: {
    name: 'FinanceFlow'
  },
  
  navigation: [
    { title: 'Home', url: '#home' },
    { title: 'Benefits', url: '#benefits' },
    { title: 'Product', url: '#product' },
    { title: 'FAQ', url: '#faq' },
    { title: 'Contact', url: '#contact' }
  ],
  
  cta_text: 'Get Started',
  
  hero: {
    title: 'Take Control of Your Financial Future',
    description: 'Smart budgeting, intelligent investments, and personalized financial insights all in one powerful app. Join thousands who\'ve transformed their financial lives.',
    primary_cta: 'Start Free Trial',
    secondary_cta: 'Watch Demo',
    stats: [
      { value: '50k+', label: 'Active Users' },
      { value: '$2.5M', label: 'Money Saved' },
      { value: '4.9/5', label: 'App Rating' }
    ]
  },
  
  mockup: {
    balance_label: 'Total Balance',
    balance_amount: '$12,450.32',
    actions: [
      { icon: 'fas fa-plus', label: 'Add' },
      { icon: 'fas fa-arrow-up', label: 'Send' },
      { icon: 'fas fa-chart-pie', label: 'Invest' }
    ]
  },
  
  benefits: {
    title: 'Why Choose FinanceFlow?',
    description: 'Discover the powerful features that make managing your finances effortless',
    items: [
      {
        icon: 'fas fa-shield-alt',
        title: 'Bank-Level Security',
        description: 'Your financial data is protected with 256-bit encryption and multi-factor authentication'
      },
      {
        icon: 'fas fa-robot',
        title: 'AI-Powered Insights',
        description: 'Get personalized recommendations and spending insights powered by advanced machine learning'
      },
      {
        icon: 'fas fa-sync-alt',
        title: 'Real-Time Sync',
        description: 'All your accounts synced in real-time across all devices for instant financial updates'
      },
      {
        icon: 'fas fa-chart-line',
        title: 'Smart Analytics',
        description: 'Detailed spending analytics and budgeting tools to help you make informed decisions'
      },
      {
        icon: 'fas fa-mobile-alt',
        title: 'Mobile First',
        description: 'Designed for mobile with an intuitive interface that works seamlessly on any device'
      },
      {
        icon: 'fas fa-headset',
        title: '24/7 Support',
        description: 'Round-the-clock customer support to help you with any questions or concerns'
      }
    ]
  },
  
  product: {
    title: 'Powerful Features for Modern Finance',
    description: 'Everything you need to manage, grow, and protect your wealth',
    features: [
      {
        title: 'Smart Budgeting',
        description: 'Create custom budgets that adapt to your spending patterns. Get alerts when you\'re approaching limits and receive suggestions for optimization.',
        features: [
          'Automatic categorization',
          'Spending alerts',
          'Budget optimization tips',
          'Goal tracking'
        ],
        type: 'chart',
        chart_data: [70, 45, 85, 60],
        reverse: false
      },
      {
        title: 'Investment Tracking',
        description: 'Monitor your investment portfolio with real-time market data. Get personalized investment recommendations based on your risk profile.',
        features: [
          'Portfolio analytics',
          'Market insights',
          'Risk assessment',
          'Performance tracking'
        ],
        type: 'investment',
        pie_data: [40, 30, 20, 10],
        reverse: true
      },
      {
        title: 'Bill Management',
        description: 'Never miss a payment again. Automatic bill tracking, payment reminders, and one-click payments for all your recurring expenses.',
        features: [
          'Automatic bill detection',
          'Payment reminders',
          'One-click payments',
          'Payment history'
        ],
        type: 'bills',
        bills_data: [
          { name: 'Electricity', amount: 120 },
          { name: 'Internet', amount: 80 },
          { name: 'Insurance', amount: 200 }
        ],
        reverse: false
      }
    ]
  },
  
  pricing: {
    title: 'Ready to Transform Your Financial Life?',
    description: 'Join thousands of users who have taken control of their finances with FinanceFlow',
    plans: [
      {
        name: 'Free',
        price: 0,
        period: 'month',
        features: [
          'Basic budgeting tools',
          'Up to 3 accounts',
          'Monthly reports',
          'Email support'
        ],
        cta: 'Get Started',
        featured: false
      },
      {
        name: 'Premium',
        price: 9,
        period: 'month',
        features: [
          'Advanced analytics',
          'Unlimited accounts',
          'Investment tracking',
          'AI insights',
          'Priority support'
        ],
        cta: 'Start Free Trial',
        featured: true,
        badge: 'Most Popular'
      },
      {
        name: 'Business',
        price: 29,
        period: 'month',
        features: [
          'Team collaboration',
          'Advanced reporting',
          'API access',
          'Custom integrations',
          'Dedicated support'
        ],
        cta: 'Contact Sales',
        featured: false
      }
    ]
  },
  
  faq: {
    title: 'Frequently Asked Questions',
    description: 'Get answers to common questions about FinanceFlow',
    items: [
      {
        question: 'Is my financial data secure?',
        answer: 'Absolutely. We use bank-level 256-bit encryption to protect your data. We never store your banking credentials, and all connections are secured with multi-factor authentication. Your data is encrypted both in transit and at rest.'
      },
      {
        question: 'How does the free trial work?',
        answer: 'You get 30 days of free access to all Premium features. No credit card required to start. After the trial, you can continue with the free plan or upgrade to Premium to keep all the advanced features.'
      },
      {
        question: 'Which banks and financial institutions do you support?',
        answer: 'We support over 10,000 financial institutions including all major banks, credit unions, and investment platforms. We\'re constantly adding support for new institutions based on user requests.'
      },
      {
        question: 'Can I use FinanceFlow on multiple devices?',
        answer: 'Yes! Your account syncs across all your devices in real-time. Use the web app on your computer, mobile app on your phone, and tablet app - all your data stays perfectly synchronized.'
      },
      {
        question: 'What if I need help or have questions?',
        answer: 'We offer 24/7 customer support through chat, email, and phone. Premium users get priority support with faster response times. We also have extensive documentation and video tutorials.'
      },
      {
        question: 'Can I cancel my subscription anytime?',
        answer: 'Yes, you can cancel your subscription at any time. There are no cancellation fees or long-term contracts. If you cancel, you\'ll continue to have access to Premium features until the end of your billing period.'
      }
    ]
  },
  
  footer: {
    description: 'Your smart financial companion for a better tomorrow. Take control of your finances with our powerful tools and insights.',
    social_links: [
      { icon: 'fab fa-twitter', url: '#' },
      { icon: 'fab fa-facebook', url: '#' },
      { icon: 'fab fa-linkedin', url: '#' },
      { icon: 'fab fa-instagram', url: '#' }
    ],
    sections: [
      {
        title: 'Product',
        links: [
          { title: 'Features', url: '#' },
          { title: 'Pricing', url: '#' },
          { title: 'Security', url: '#' },
          { title: 'Mobile App', url: '#' },
          { title: 'API', url: '#' }
        ]
      },
      {
        title: 'Company',
        links: [
          { title: 'About Us', url: '#' },
          { title: 'Careers', url: '#' },
          { title: 'Press', url: '#' },
          { title: 'Blog', url: '#' },
          { title: 'Contact', url: '#' }
        ]
      },
      {
        title: 'Support',
        links: [
          { title: 'Help Center', url: '#' },
          { title: 'Documentation', url: '#' },
          { title: 'Community', url: '#' },
          { title: 'Status', url: '#' },
          { title: 'Privacy Policy', url: '#' }
        ]
      }
    ],
    download_section: {
      title: 'Download',
      apps: [
        {
          icon: 'fab fa-apple',
          text: 'Download on the',
          store: 'App Store',
          url: '#'
        },
        {
          icon: 'fab fa-google-play',
          text: 'Get it on',
          store: 'Google Play',
          url: '#'
        }
      ]
    },
    copyright: '© 2024 FinanceFlow. All rights reserved.',
    legal_links: [
      { title: 'Privacy Policy', url: '#' },
      { title: 'Terms of Service', url: '#' },
      { title: 'Cookie Policy', url: '#' }
    ]
  }
};