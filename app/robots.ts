export default function robots() {
 return process.env.VERCEL_ENV === 'production'
 ? {rules:{userAgent:'*',allow:'/'},sitemap:'https://www.rosecitydistributiongroup.com/sitemap.xml'}
 : {rules:{userAgent:'*',disallow:'/'}}
}
