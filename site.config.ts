import { siteConfig } from './lib/site-config'

export default siteConfig({
  // the site's root Notion page (required)
  rootNotionPageId: '2117e1f4c15680efa130e2f9f7c5d582',

  // if you want to restrict pages to a single notion workspace (optional)
  // (this should be a Notion ID; see the docs for how to extract this)
  rootNotionSpaceId: null,

  // basic site info (required)
  name: 'Notion Site',
  domain: 'jmannix.com',
  author: 'Jacob Mannix',

  // open graph metadata (optional)
  description: 'Personal site of Jacob Mannix',

  // social usernames (optional)
  // twitter: '',
  // github: 'jacobmannix',
  // linkedin: 'jacobmannix',
  // mastodon: '#', // optional mastodon profile URL, provides link verification
  // newsletter: '#', // optional newsletter URL
  // youtube: '#', // optional youtube channel name or `channel/UCGbXXXXXXXXXXXXXXXXXXXXXX`

  // default notion icon and cover images for site-wide consistency (optional)
  // page-specific values will override these site-wide defaults
  defaultPageIcon: null,
  defaultPageCover: null,
  defaultPageCoverPosition: 0.5,

  // whether or not to enable support for LQIP preview images (optional)
  isPreviewImageSupportEnabled: true,

  // whether or not redis is enabled for caching generated preview images (optional)
  // NOTE: if you enable redis, you need to set the `REDIS_HOST` and `REDIS_PASSWORD`
  // environment variables. see the readme for more info
  isRedisEnabled: false,

  // map of notion page IDs to URL paths (optional)
  // any pages defined here will override their default URL paths

  // pageUrlOverrides: {
  //   '/recipes': '6b2e7d96bc654233997b6a088dcae0b2',
  //   '/games': '1d27e1f4c1568086bacdf0df9b6e996e',
  //   '/onetwofc': '1c77e1f4c15680209b12f4856771721d'
  // },
  
  pageUrlOverrides: null,

  pageUrlAdditions: {
    '/onetwofc': '1c77e1f4c15680209b12f4856771721d'
  },

  // whether to use the default notion navigation style or a custom one with links to
  // important pages. To use `navigationLinks`, set `navigationStyle` to `custom`.
  // navigationStyle: 'default'
  navigationStyle: 'custom',
  navigationLinks: [
    {
      title: 'Home',
      pageId: '2117e1f4c15680efa130e2f9f7c5d582'
    },
    {
      title: 'Recipes',
      pageId: '2117e1f4c1568072859fce9a5ca710fe'
    },
    {
      title: 'Games',
      pageId: '2117e1f4c156801c9fc6f2a628e26baa'
    },
    {
      title: 'Temp',
      pageId: 'Temp-2117e1f4c156800d9b94ffbe71b3928e'
    }
  ]
})
