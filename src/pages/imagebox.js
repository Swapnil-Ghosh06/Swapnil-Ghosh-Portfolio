import React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import Footer from "../components/footer"

const boxStyles = {
  position: "relative",
  padding: "0 0 4rem",
}

const textStyle = {
  padding: "0 1.75rem",
  width: "100%",
  overflow: "hidden",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis",
}

const ImageBox = () => {
  return (
    <Layout>
      <Seo title="ImageBox" />
      <main className="zoom-out" style={{ padding: "4.5rem 0 0" }}>
        <div style={boxStyles}>
          <div style={textStyle}>
            <h4>No resources found.</h4>
          </div>
        </div>
        <Footer />
      </main>
    </Layout>
  )
}
export default ImageBox
