import { Link } from "@/components/next-components";
import { Box, Button, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { memo } from "react";

const LinkedInNews: React.FC = memo(() => {
  return (
    <div className="py-4 bg-white border border-zinc-200 rounded-xl">
      <div className="px-4">
        <Typography variant="h2" className="text-lg font-medium">
          LinkedIn News
        </Typography>
        <Typography
          variant="subtitle1"
          className="text-zinc-500 text-sm font-medium mt-2"
        >
          Top stories
        </Typography>
      </div>
      <div className="space-y-2 mt-3">
        {[1, 2, 3, 4, 5].map((news) => (
          <Box
            className="px-4 hover:bg-black/10 flex flex-col"
            component={Link}
            href={"#"}
            key={news}
          >
            <Typography variant="subtitle2">
              The Big Ideas to shape 2026
            </Typography>
            <Typography variant="caption" className="text-zinc-500">
              2h ago • 27,4838 readers
            </Typography>
          </Box>
        ))}
        <div className="px-4">
          <Button
            variant="text"
            className="py-0.5 px-1 gap-1 text-sm items-center normal-case  hover:bg-black/10 text-zinc-600 relative -left-1"
          >
            Show more <ExpandMoreIcon />
          </Button>
        </div>
      </div>
    </div>
  );
});

export default LinkedInNews;
