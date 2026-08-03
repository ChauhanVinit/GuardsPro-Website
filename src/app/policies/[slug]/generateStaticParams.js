import {
    policySlugs
} from '../data/slugs'

export default function generateStaticParams() {
    return policySlugs.map((slug) => ({
        slug
    }))
}