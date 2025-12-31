import { Avatar, Box, Button } from "@mui/material";
import YouTubeIcon from "@mui/icons-material/YouTube";
import PhotoIcon from "@mui/icons-material/Photo";
import ArticleIcon from "@mui/icons-material/Article";

const UploadPost = () => {
  return (
    <Box className="p-4 pb-2 rounded-xl border border-zinc-200 bg-white">
      <div className="flex gap-2">
        <Avatar src="/avatar.jpg" sx={{ width: 48, height: 48 }} />
        <Button className="rounded-full w-full justify-start px-4 border  normal-case text-black/75">
          Start a post
        </Button>
      </div>
      <div className="flex items-center justify-around mt-3">
        <Button className="text-black/75 normal-case gap-1.5">
          <YouTubeIcon className="text-green-500" />
          Video
        </Button>
        <Button className="text-black/75 normal-case gap-1.5">
          <PhotoIcon className="text-blue-500" />
          Photo
        </Button>
        <Button className="text-black/75 normal-case gap-1.5">
          <ArticleIcon className="text-orange-500" />
          Write article
        </Button>
      </div>
    </Box>
  );
};

export default UploadPost;
