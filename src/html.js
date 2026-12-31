import React from "react"
import PropTypes from "prop-types"

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Brygada+1918:wght@600&family=PT+Sans:wght@400;700&display=swap"

// A stylesheet added by a script does not block rendering, a <link> in the
// HTML would hold back the first paint until Google Fonts responds
const LOAD_FONTS = `(function(){var l=document.createElement("link");l.rel="stylesheet";l.href="${FONTS_URL}";document.head.appendChild(l)})()`

// Marks visitors from abroad who do not read Polish, see ForeignNote. Here in
// the head, so the note is on the first frame and does not push the page down.
const MARK_FOREIGN = `(function(){var l=navigator.languages||[navigator.language||""],z="";try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}if(z!=="Europe/Warsaw"&&!/(^|,)pl/i.test(l.join()))document.documentElement.setAttribute("data-foreign","")})()`

// HTML component that allows Gatsby's Head API to manage titles properly
// lang="pl" is the default; htmlAttributes from the Head API override it per page
export default function HTML({
  htmlAttributes,
  headComponents,
  bodyAttributes,
  preBodyComponents,
  body,
  postBodyComponents,
}) {
  return (
    <html lang="pl" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: LOAD_FONTS }} />
        <script dangerouslySetInnerHTML={{ __html: MARK_FOREIGN }} />
        <noscript>
          <link rel="stylesheet" href={FONTS_URL} />
        </noscript>
        {headComponents}
      </head>
      <body {...bodyAttributes}>
        {preBodyComponents}
        <div
          key="body"
          id="___gatsby"
          dangerouslySetInnerHTML={{ __html: body }}
        />
        {postBodyComponents}
      </body>
    </html>
  )
}

HTML.propTypes = {
  htmlAttributes: PropTypes.object,
  headComponents: PropTypes.array,
  bodyAttributes: PropTypes.object,
  preBodyComponents: PropTypes.array,
  body: PropTypes.string,
  postBodyComponents: PropTypes.array,
}
