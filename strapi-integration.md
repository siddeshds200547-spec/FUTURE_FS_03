# Strapi integration (notes)

1. Run Strapi (separate repo/server) and create content-types for pages, posts, hero, etc.
2. Expose REST or GraphQL and set `NEXT_PUBLIC_API_URL` to point to your Strapi instance.
3. Use `axios` from the frontend to fetch content during SSR (getServerSideProps) or at build-time (getStaticProps).
