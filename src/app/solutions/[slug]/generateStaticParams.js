import { solutionSlugs } from '../data/slugs'

export default function generateStaticParams() {
    return solutionSlugs.map((slug) => ({ slug }))
}


