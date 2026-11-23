import NotFoundView from '../components/NotFoundView.jsx'
import SEO from '../components/SEO.jsx'

function NotFound() {
  return (
    <>
      <SEO
        title="Page not found | Medical Global Academy"
        description="The page you were looking for could not be found."
        noindex
      />
      <NotFoundView
        heading="We couldn't find that page"
        message="The link may be broken, or the page may have moved. Check the address, or use one of the links below."
        primary={{ to: '/', label: 'Go to homepage' }}
        secondary={{ to: '/courses', label: 'Browse courses' }}
      />
    </>
  )
}

export default NotFound
