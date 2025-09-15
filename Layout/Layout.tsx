import { Box } from "@mui/material";
import Head from "next/head";
import { useState } from "react";
import Navbar from "../src/components/Navbar/Navbar";
import { ILayout } from "../src/Types/Types";
import CustomDrawer from "../src/components/Drawer/Drawer";
import Footer from "../src/components/Footer/Footer";

const Layout = ({ navbarSx, title, children, desc }: ILayout) => {
  const [isOpen, setOpen] = useState(false);

  const toggleDrawer = (state?: boolean) => {
    setOpen(state !== undefined ? state : !isOpen);
  };

  return (
    <>
      <Head>
        <title>{title || "Yosra Karoui Personal Portfolio | Data Engineer & Analyst"}</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="shortcut icon" href="/logo.png" />

        <meta
          name="description"
          content={
            desc ||
            "Yosra Karoui personal portfolio, showcasing expertise in data engineering, analysis, and building data-driven solutions."
          }
        />

        <meta property="og:title" content="Yosra Karoui Personal Portfolio | Data Engineer & Analyst" />
        <meta property="og:url" content="https://yourportfoliourl.com" />
        <meta
          property="og:description"
          content="Yosra Karoui | Data Engineer & Analyst. Explore my portfolio and projects."
        />
        <meta property="og:image" content="/logo.png" />

        <meta httpEquiv="content-language" content="en" />
        <meta charSet="UTF-8" />
        <meta name="robots" content="index, follow" />
        <meta name="keywords" content="Data Engineer, Data Analyst, Portfolio, Yosra Karoui" />
        <meta name="author" content="Yosra Karoui" />
        <meta name="publisher" content="Yosra Karoui" />
        <meta name="copyright" content="Yosra Karoui" />
        <meta name="page-topic" content="Data Engineering & Analysis Portfolio" />
        <meta name="page-type" content="Portfolio" />
        <meta name="audience" content="Everyone" />
      </Head>

      <Navbar toggleDrawer={toggleDrawer} navbarSx={navbarSx} />
      <CustomDrawer isOpen={isOpen} toggleDrawer={toggleDrawer} />

      <Box className="site-content">{children}</Box>

      <Footer />
    </>
  );
};

export default Layout;

