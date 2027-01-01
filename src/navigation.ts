import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    // {
    //   text: 'Homes',
    //   links: [
    //     {
    //       text: 'SaaS',
    //       href: getPermalink('/homes/saas'),
    //     },
    //     {
    //       text: 'Startup',
    //       href: getPermalink('/homes/startup'),
    //     },
    //     {
    //       text: 'Mobile App',
    //       href: getPermalink('/homes/mobile-app'),
    //     },
    //     {
    //       text: 'Personal',
    //       href: getPermalink('/homes/personal'),
    //     },
    //   ],
    // },
    {
      text: 'Features',
      href: getPermalink('/#features'),
    },
    {
      text: 'Radio',
      href: getPermalink('https://radio.motormaven.us'),
    },
    {
      text: 'Gallery',
      href: getPermalink('https://gallery.motormaven.us/'),
    },
    {
      text: 'Staff',
      href: getPermalink('/staff'),
    },
    {
      text: 'Modpack',
      href: getPermalink('/modpack'),
    },
    // {
    //   text: 'Blog',
    //   links: [
    //     {
    //       text: 'Blog List',
    //       href: getBlogPermalink(),
    //     },
    //     {
    //       text: 'Article',
    //       href: getPermalink('get-started-website-with-astro-tailwind-css', 'post'),
    //     },
    //     {
    //       text: 'Article (with MDX)',
    //       href: getPermalink('markdown-elements-demo-post', 'post'),
    //     },
    //     {
    //       text: 'Category Page',
    //       href: getPermalink('tutorials', 'category'),
    //     },
    //     {
    //       text: 'Tag Page',
    //       href: getPermalink('astro', 'tag'),
    //     },
    //   ],
    // },
  ],
  actions: [{ text: 'Join the Discord', href: 'https://discord.gg/motormaven', target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: ' ',
      links: [{ text: ' ', href: getBlogPermalink() }],
    },
    {
      title: ' ',
      links: [{ text: ' ', href: getBlogPermalink() }],
    },
    {
      title: ' ',
      links: [{ text: ' ', href: getBlogPermalink() }],
    },
    {
      title: 'Links',
      links: [
        { text: 'Discord', href: getPermalink('https://discord.gg/motormaven') },
        { text: 'Radio', href: getPermalink('https://radio.motormaven.us') },
        { text: 'Gallery', href: getPermalink('https://gallery.motormaven.us/') },
        {
          text: 'Download Modpack',
          href: getPermalink(
            'https://github.com/Motor-Maven/website/releases/download/Modpack-1.0/MotorMavenModpack-v1.0.zip'
          ),
        },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [{ ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/Motor-Maven' }],
  footNote: `
    <a class="text-blue-600 underline dark:text" href="https://github.com/Motor-Maven"> Motor Maven Technology Department</a> · All rights reserved.
  `,
};
