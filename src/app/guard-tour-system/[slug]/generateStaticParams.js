import {
    guardTourSlugs
} from '../data/slugs'

export default function generateStaticParams() {
    return guardTourSlugs.map((slug) => ({
        slug
    }))
}