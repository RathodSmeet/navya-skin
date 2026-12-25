# Navya Skin

A colourful, animated Shopify store for a made-up skincare brand. This is a portfolio project, and nothing in the store is for sale.

**Status:** built and tested locally, final store check to do

## Built with

- Shopify Online Store 2.0, based on [Dawn](https://github.com/Shopify/dawn) 16.2.0
- Liquid, metafields and metaobjects
- Tailwind CSS v4 and plain JavaScript

## Where to look

- [Project brief](docs/figma-brief.md): design tokens, section plans and progress
- [QA report](docs/qa-report.md): what was tested, what was fixed and what is left
- `sections/custom-*` and `snippets/custom-*`: the code written for this project. Everything else comes from Dawn

## Run it locally

```bash
npm install -g @shopify/cli@latest
shopify theme dev --store your-store.myshopify.com
```

## License

Dawn's license is in [LICENSE.md](LICENSE.md).
