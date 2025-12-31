import { Box } from "@mui/material";
import Feed from "@/components/home-feed/feed";
import LeftProfileCard from "@/components/home-feed/left-profile";
import LinkedInNews from "@/components/home-feed/linkein-news";

const Page = () => {
  return (
    <Box className="flex-1 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6 max-w-screen-lg mx-auto py-3 md:py-6 px-4">
      <div className="sm:sticky top-21.5 flex-1 sm:max-w-60 md::max-w-64">
        <LeftProfileCard />
      </div>
      <div className="flex-1">
        <Feed />
      </div>
      <div className="max-md:hidden flex-1 max-w-60 lg:max-w-75">
        <LinkedInNews />
      </div>
    </Box>
  );
};

export default Page;
