"use client";
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiEarthLine } from "react-icons/ri";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import styles from "./navbar.module.css";

const drawerWidth = 240;

export default function NavBar(props) {
  const { locale } = props;

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [logo, setLogo] = React.useState(null);

  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations();

  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  React.useEffect(() => {
    const fetchLogo = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_DBURL}/api/setting/logo`,
          {
            headers: {
              "Content-Type": "application/json",
            },
            next: { revalidate: 5000 },
          }
        );
        const data = await response.json();
        setLogo(data.logo);
      } catch (error) {
        console.error("Failed to fetch the logo:", error);
      }
    };

    fetchLogo();
  }, []);

  const navItemsAr = [
    { label: t("Navbar.home"), path: `/${locale}` },
    { label: t("Navbar.products"), path: `/${locale}/products` },
    { label: t("Navbar.about"), path: `/${locale}/about-us` },
    { label: t("Navbar.contact"), path: `/${locale}/contact-us` },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const handleChangeLang = () => {
    const forattedPath = pathname.split("/");
    router.replace(
      `/${forattedPath[1] === "en" ? "ar" : "en"}/${
        forattedPath[2] ? forattedPath[2] : ""
      }${forattedPath[3] ? `/${forattedPath[3]}` : ""}`
    );
  };

  const drawer = (
    <Box sx={{ textAlign: "center", padding: "15px" }}>
      <Typography onClick={handleDrawerToggle} variant="div" sx={{ my: 2 }}>
        <Link href={`/`}>
          {logo && (
            <img
              style={{
                margin: "0 auto",
              }}
              src={logo}
              width={100}
              height={80}
              alt="Logo"
              draggable="false"
            />
          )}
        </Link>
      </Typography>
      <Divider />
      <List className="mt-[20px]">
        {navItemsAr.map((item, index) => (
          <ListItem key={index} onClick={handleDrawerToggle} disablePadding>
            <ListItemButton
              sx={{
                textAlign: "center",
              }}
            >
              <Link href={item.path}>
                <Typography
                  sx={{
                    fontSize: "18px",
                    fontFamily: "Cairo",
                    fontWeight: "500",
                  }}
                >
                  {item.label}
                </Typography>
              </Link>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  // const container =
  //   window !== undefined ? () => window().document.body : undefined;

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        position: "sticky",
        top: 0,
        zIndex: 40,
        backgroundColor: "transparent",
      }}
    >
      <CssBaseline />
      <AppBar
        component="nav"
        position={"static"}
        sx={{
          backgroundColor:
            isScrolled || pathname.split("/")[3]
              ? "#fff"
              : "rgba(0, 0, 0, 0.5)",
          transition: "0.3s ease-in-out",
          // boxShadow: "none",
        }}
      >
        <Toolbar className="px-[16px] md-u:px-[120px] flex justify-between items-center xl:py-[5px]">
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{
              marginLeft: locale === "ar" ? 2 : 0,
              marginRight: locale === "en" ? 2 : 0,
              display: { md: "none" },
              padding: "0",
            }}
          >
            <MenuIcon
              className={
                isScrolled || pathname.split("/")[3]
                  ? "text-[#000]"
                  : "text-[#fff]"
              }
            />
          </IconButton>
          <Typography
            component="div"
            sx={{
              marginLeft: {
                xs: locale === "ar" ? "35px" : "0px",
                lg: locale === "ar" ? "91px" : "0px",
              },
              marginRight: {
                xs: locale === "en" ? "35px" : "0px",
                lg: locale === "en" ? "91px" : "0px",
              },
              display: { xs: "flex", sm: "block" },
              justifyContent: { xs: "end" },
              minWidth: "63px",
              minHeight: "32px",
            }}
          >
            <Link href={`/`} className=" w-full">
              {logo && (
                <img
                  src={logo}
                  className="w-[100px] md:w-[140px] h-[80px] object-cover"
                  alt="Logo"
                  draggable="false"
                />
              )}
            </Link>
          </Typography>
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              justifyContent: "space-between",
              flexGrow: 1,
              position: "relative",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "end",
                gap: "48px",
                flexGrow: 1,
              }}
            >
              {navItemsAr.map((item, index) => (
                <React.Fragment key={index}>
                  <Box
                    sx={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      overflow: "hidden",
                    }}
                  >
                    <Link href={item.path}>
                      <Typography
                        className={`${
                          isScrolled || pathname.split("/")[3]
                            ? styles.nav_link_scrolled
                            : styles.nav_link
                        } text-[13px] xl:text-[18px] ${
                          item.path === pathname && styles.active
                        }`}
                        sx={{
                          color:
                            isScrolled || pathname.split("/")[3]
                              ? "#000"
                              : "#fff",
                          transition: "0.3s ease-in-out",
                          fontSize: "18px",
                          fontFamily: "Cairo",
                          fontWeight: "500",
                          paddingBottom: "8px",
                          display: "flex",
                          alignItems: "center",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Link>
                  </Box>
                </React.Fragment>
              ))}
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              flexGrow: 1,
              margin: { xs: "24px", md: "0" },
              gap: "15px",
            }}
          >
            {/* <a
              href="/Osos- Profile.pdf"
              download="Asos Profile.pdf"
              className="flex items-center gap-[8px] whitespace-nowrap text-[14px] md:text-[16px] border-[#fff] border-[1px] rounded-md p-1 px-[20px]"
            >
              <span className="font-Cairo font-medium">
                {t("Navbar.profile")}
              </span>
            </a> */}

            <button
              onClick={() => {
                handleChangeLang();
              }}
              className="flex items-center gap-[8px]"
              style={{ fontFamily: "Cairo, sans-serif" }}
            >
              <span
                className="font-Cairo font-medium"
                style={{
                  color: isScrolled || pathname.split("/")[3] ? "#000" : "#fff",
                  fontSize: "20px",
                }}
              >
                {t("Navbar.locale")}
              </span>
              <RiEarthLine
                color={
                  isScrolled || pathname.split("/")[3] ? "#d11c2b" : "#fff"
                }
                style={{ width: "20px", height: "20px" }}
              />
            </button>
          </Box>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          // container={container}
          variant="temporary"
          anchor={locale == "ar" ? "right" : "left"}
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          PaperProps={{
            sx: {
              backgroundColor: "#242424",
              color: "#d11c2b",
            },
          }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </Box>
  );
}
