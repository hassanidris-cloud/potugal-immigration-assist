import Head from 'next/head'
import Link from 'next/link'
import SiteNav from '../components/SiteNav'

const localPhotos = [
  { author: 'Rui Sousa', id: 'dHyZit2MPAs' },
  { author: 'Daniel Sessler', id: 'g3O3xWspoN4' },
  { author: 'Nick Karvounis', id: '7xiADv3VZ0k' },
  { author: 'Nick Karvounis', id: 'Prb-sjOUBFs' },
]
const remotePhotos = [
  "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d",
  "https://images.unsplash.com/photo-1543783207-ec64e4d95325",
  "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5",
  "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
  "https://images.unsplash.com/photo-1497366216548-37526070297c",
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85",
  "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9",
  "https://images.unsplash.com/photo-1524661135-423995f22d0b",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
  "https://images.unsplash.com/photo-1511895426328-dc8714191300",
  "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  "https://images.unsplash.com/photo-1488646953014-85cb44e25828",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
  "https://images.unsplash.com/photo-1552664730-d307ca884978",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24",
  "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b",
  "https://images.unsplash.com/photo-1585208798174-6cedd86e019a",
  "https://images.unsplash.com/photo-1533929736458-ca588d08c8be",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64",
  "https://images.unsplash.com/photo-1523531294919-4fcdb0648f1e",
  "https://images.unsplash.com/photo-1506929562872-bb421503ef21",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
]

export default function ImageCredits() {
  return (
    <>
      <Head>
        <title>Image credits — WINIT Portugal Immigration</title>
        <meta name="description" content="Image sources used on the WINIT Portugal Immigration website." />
        <link rel="canonical" href="https://www.winit.biz/image-credits" />
      </Head>
      <div className="home-nav-spacer policy-page" style={{ minHeight: '100vh' }}>
        <SiteNav />
        <main className="policy-main">
          <h1>Image credits</h1>
          <p>Thank you to the photographers whose work appears on our website.</p>
          <h2>Photographs with recorded creator attribution</h2>
          <ul>
            {localPhotos.map(({ author, id }) => (
              <li key={id}><a href={`https://unsplash.com/photos/${id}`}>{author} on Unsplash</a></li>
            ))}
          </ul>
          <h2>Additional photographs from Unsplash</h2>
          <p>The original image sources are linked below. Individual creator names are not recorded in our site assets.</p>
          <ul style={{ columns: '2 16rem', overflowWrap: 'anywhere' }}>
            {remotePhotos.map((url, i) => <li key={url}><a href={url}>Unsplash image {i + 1}</a></li>)}
          </ul>
          <p>The D2 investment background is a locally stored image with no creator recorded.</p>
          <p><Link href="/">Back to home</Link></p>
        </main>
      </div>
    </>
  )
}
