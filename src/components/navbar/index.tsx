"use client";

// import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import {
  Apps,
  BusinessCenter,
  Home,
  LinkedIn,
  Message,
  Notifications,
  People,
  Search,
  Work,
  ArrowDropDown,
  MoreVert,
  Close,
} from "@mui/icons-material";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import React, { memo, useState } from "react";

interface NavItem {
  id: string;
  icon: React.ReactElement;
  label: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: "home", icon: <Home />, label: "Home" },
  { id: "network", icon: <People />, label: "My Network", badge: 1 },
  { id: "jobs", icon: <Work />, label: "Jobs" },
  { id: "messaging", icon: <Message />, label: "Messaging" },
  {
    id: "notifications",
    icon: <Notifications />,
    label: "Notifications",
    badge: 2,
  },
];
const Navbar: React.FC = memo(() => {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [meAnchorEl, setMeAnchorEl] = useState<null | HTMLElement>(null);
  const [businessAnchorEl, setBusinessAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);

  const handleMeClick = (event: React.MouseEvent<HTMLElement>) => {
    setMeAnchorEl(event.currentTarget);
  };

  const handleMeClose = () => {
    setMeAnchorEl(null);
  };

  const handleBusinessClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setBusinessAnchorEl(event.currentTarget);
  };

  const handleBusinessClose = () => {
    setBusinessAnchorEl(null);
  };

  return (
    <AppBar
      position="sticky"
      className="bg-white shadow-sm border-b border-gray-200 px-4"
      elevation={0}
    >
      <Box className="max-w-screen-lg w-full mx-auto flex items-center justify-between">
        <Box className="flex items-center gap-2">
          <LinkedIn className="text-5xl text-blue-700" />
          <TextField
            className="w-full lg:max-w-xl"
            placeholder="Search"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "9999px",
                paddingBlock: "2px",
                paddingLeft: "8px",
              },
              "& .MuiOutlinedInput-input": {
                padding: "4px",
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search fontSize="small" className="relative top-0.5" />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
        <Box className="hidden md:flex pt-2">
          <Box className="flex gap-0">
            {navItems.map((item) => (
              <IconButton
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center rounded-none px-3 lg:px-4 lg:min-w-14 lg:h-13 relative ${
                  activeTab === item.id ? "text-blck" : "text-gray-600"
                }  hover:text-black`}
              >
                {item.badge ? (
                  <Badge
                    badgeContent={item.badge}
                    color="error"
                    classes={{
                      badge: "text-[10px] h-4 min-w-[16px] px-1",
                    }}
                  >
                    {item.icon}
                  </Badge>
                ) : (
                  item.icon
                )}
                <Typography className="text-xs font-normal mt-0.5">
                  {item.label}
                </Typography>
                {activeTab === item.id && (
                  <Box className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
                )}
              </IconButton>
            ))}
            <IconButton
              onClick={handleMeClick}
              className={`flex flex-col items-center justify-center rounded-none px-3 lg:px-4 md:min-w-14 md:h-13 ${
                activeTab === "me" ? "text-blue-600" : "text-gray-600"
              } hover:bg-black/5`}
            >
              <Avatar className="w-6 h-6 text-xs bg-blue-600">D</Avatar>
              <Box className="flex items-center gap-0.5">
                <Typography className="text-xs font-normal mt-0.5">
                  Me
                </Typography>
                <ArrowDropDown className="text-base" />
              </Box>
            </IconButton>
          </Box>
          <Menu
            anchorEl={meAnchorEl}
            open={Boolean(meAnchorEl)}
            onClose={handleMeClose}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            PaperProps={{
              className:
                "w-[300px] rounded-lg shadow-xl border border-gray-200 mt-2",
            }}
          >
            <Box className="p-4 flex gap-3">
              <Avatar className="w-14 h-14 bg-blue-600">D</Avatar>
              <Box>
                <Typography className="font-semibold text-sm">
                  Dhruv Parmar
                </Typography>
                <Typography className="text-xs text-gray-600 leading-snug">
                  ReactJS | NextJS | Angular | NodeJS | ExpressJS | NestJS |
                  MongoDB | PostgreSQL | TailwindCSS | GSAP | ThreeJS
                </Typography>
              </Box>
            </Box>

            <Box className="px-4 pb-3">
              <button className="w-full text-sm text-blue-600 border border-blue-600 rounded-full py-1.5 font-medium hover:bg-blue-50">
                View profile
              </button>
            </Box>

            <Divider />

            <Box className="px-4 py-2">
              <Typography className="text-xs font-semibold text-gray-500 mb-1">
                Account
              </Typography>
              <MenuItem className="text-sm">Try Premium for free</MenuItem>
              <MenuItem className="text-sm">Settings & Privacy</MenuItem>
              <MenuItem className="text-sm">Help</MenuItem>
              <MenuItem className="text-sm">Language</MenuItem>
            </Box>

            <Divider />

            <Box className="px-4 py-2">
              <Typography className="text-xs font-semibold text-gray-500 mb-1">
                Manage
              </Typography>
              <MenuItem className="text-sm">Posts & Activity</MenuItem>
              <MenuItem className="text-sm">Job Posting Account</MenuItem>
            </Box>

            <Divider />

            <MenuItem className="text-sm px-4 py-2">Sign Out</MenuItem>
          </Menu>

          <Divider orientation="vertical" flexItem className="mx-2 my-2" />
          <IconButton
            onClick={handleBusinessClick}
            className="flex flex-col items-center justify-center rounded-none px-3 lg:px-4 md:min-w-14 md:h-13 text-gray-600 hover:bg-black/5"
          >
            <Apps className="text-2xl" />
            <Box className="flex items-center gap-0.5">
              <Typography className="text-xs font-normal mt-0.5">
                For Business
              </Typography>
              <ArrowDropDown className="text-base" />
            </Box>
          </IconButton>

          <Menu
            anchorEl={businessAnchorEl}
            open={Boolean(businessAnchorEl)}
            onClose={handleBusinessClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            PaperProps={{
              className:
                "w-[720px] rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.15)] border border-gray-200 mt-2",
            }}
          >
            <Box className="grid grid-cols-[280px_1fr] py-6">
              <Box className="px-6">
                <Typography className="font-semibold text-base mb-4">
                  My Apps
                </Typography>

                <BusinessIconItem title="Sell" />
                <BusinessIconItem title="Groups" />

                <SectionLabel label="Talent" />
                <BusinessIconItem title="Talent Insights" />
                <BusinessIconItem title="Hire with AI" />

                <SectionLabel label="Sales" />
                <BusinessIconItem title="Services Marketplace" />

                <SectionLabel label="Marketing" />
                <BusinessIconItem title="Advertise" />

                <SectionLabel label="Learning" />
                <BusinessIconItem title="Learning" />
              </Box>

              {/* RIGHT COLUMN */}
              <Box className="px-6 border-l border-black/10">
                <Typography className="font-semibold text-base mb-4">
                  Explore more for business
                </Typography>

                <BusinessTextItem
                  title="Hire on LinkedIn"
                  subtitle="Find, attract and recruit talent"
                />
                <BusinessTextItem
                  title="Sell with LinkedIn"
                  subtitle="Unlock sales opportunities"
                />
                <BusinessTextItem
                  title="Hire for your small business"
                  subtitle="Millions of small businesses hire on LinkedIn"
                />
                <BusinessTextItem
                  title="Advertise on LinkedIn"
                  subtitle="Acquire customers and grow your business"
                />
                <BusinessTextItem
                  title="Get started with Premium"
                  subtitle="Expand and leverage your network"
                />
                <BusinessTextItem
                  title="Learn with LinkedIn"
                  subtitle="Courses to develop your employees"
                />
                <BusinessTextItem
                  title="Admin Center"
                  subtitle="Manage billing and account details"
                />

                <Divider className="my-4" />

                <Typography className="text-sm font-semibold cursor-pointer hover:underline">
                  Create a Company Page +
                </Typography>
              </Box>
            </Box>
          </Menu>

          <Box className="flex items-center gap-1 px-2 lg:px-4 cursor-pointer text-[#915907] hover:bg-[#915907]/8 rounded">
            <Box className="w-8 h-8 bg-gradient-to-br from-[#915907] to-[#f5c469] rounded-sm flex items-center justify-center text-base font-bold text-white">
              ♔
            </Box>
            <Typography className="text-xs font-semibold">
              Try Premium for ₹0
            </Typography>
          </Box>
        </Box>
        <IconButton
          className="md:hidden text-gray-600"
          onClick={() => setMobileDrawerOpen(true)}
        >
          <MoreVert />
        </IconButton>
        <Drawer
          anchor="right"
          open={mobileDrawerOpen}
          onClose={() => setMobileDrawerOpen(false)}
          PaperProps={{
            className: "w-[280px]",
          }}
        >
          <Box className="p-4">
            <Box className="flex items-center justify-between mb-6">
              <Typography className="font-semibold text-lg">Menu</Typography>
              <IconButton onClick={() => setMobileDrawerOpen(false)}>
                <Close />
              </IconButton>
            </Box>

            <Box className="flex items-center gap-3 mb-4 pb-4 border-b">
              <Avatar className="w-12 h-12 bg-[#0a66c2]">D</Avatar>
              <Box>
                <Typography className="font-semibold">Dhruv Parmar</Typography>
                <Typography className="text-xs text-gray-600">
                  View profile
                </Typography>
              </Box>
            </Box>

            {navItems.map((item) => (
              <Box
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileDrawerOpen(false);
                }}
                className={`flex items-center gap-4 p-3 rounded cursor-pointer ${
                  activeTab === item.id
                    ? "bg-[#0a66c2]/10 text-[#0a66c2]"
                    : "hover:bg-gray-100"
                }`}
              >
                {item.badge ? (
                  <Badge
                    badgeContent={item.badge}
                    color="error"
                    classes={{
                      badge: "text-[10px] h-4 min-w-[16px] px-1",
                    }}
                  >
                    {item.icon}
                  </Badge>
                ) : (
                  item.icon
                )}
                <Typography className="font-medium">{item.label}</Typography>
              </Box>
            ))}

            <Divider className="my-4" />

            <MenuItem onClick={() => setMobileDrawerOpen(false)}>
              <Apps className="mr-3" />
              For Business
            </MenuItem>
            <MenuItem onClick={() => setMobileDrawerOpen(false)}>
              Settings & Privacy
            </MenuItem>
            <MenuItem onClick={() => setMobileDrawerOpen(false)}>Help</MenuItem>

            <Box className="mt-4 p-3 bg-[#915907]/10 rounded">
              <Typography className="text-xs font-semibold text-[#915907]">
                Try Premium for ₹0
              </Typography>
            </Box>
          </Box>
        </Drawer>
      </Box>
    </AppBar>
  );
});
const SectionLabel = ({ label }: { label: string }) => (
  <Typography className="text-xs text-gray-500 mt-4 mb-2">{label}</Typography>
);

const BusinessIconItem = ({ title }: { title: string }) => (
  <Box className="flex items-center gap-3 px-2 py-2 rounded cursor-pointer hover:bg-gray-100">
    <Box className="w-8 h-8 bg-blue-600 rounded-full" />
    <Typography className="text-sm">{title}</Typography>
  </Box>
);

const BusinessTextItem = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => (
  <Box className="mb-4 cursor-pointer">
    <Typography className="text-sm font-semibold hover:underline">
      {title}
    </Typography>
    <Typography className="text-xs text-gray-500">{subtitle}</Typography>
  </Box>
);

export default Navbar;
