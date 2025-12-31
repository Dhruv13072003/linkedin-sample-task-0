import { Avatar, Button, Typography } from "@mui/material";
import UploadPost from "./upload-post";
import VerifiedIcon from "@mui/icons-material/Verified";
import Image from "next/image";
import { memo } from "react";

import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import CommentIcon from "@mui/icons-material/Comment";
import ReplyAllIcon from "@mui/icons-material/ReplyAll";
import SendIcon from "@mui/icons-material/Send";

const postButtons = [
  { icon: ThumbUpAltIcon, lable: "Like" },
  { icon: CommentIcon, lable: "Comment" },
  { icon: ReplyAllIcon, lable: "Repost" },
  { icon: SendIcon, lable: "Send" },
];

const Post: React.FC = memo(() => {
  return (
    <div className="border border-zinc-200 bg-white rounded-xl">
      <div className="p-4 flex items-center gap-2">
        <Avatar src="/avatar.jpg" sx={{ width: 48, height: 48 }} />
        <div>
          <Typography variant="h2" className="font-medium text-base leading-0">
            Author Name <VerifiedIcon className="text-blue-600 text-base" />
          </Typography>
          <Typography variant="caption" className="leading-4 line-clamp-1">
            ReactJS | NextJS | Angular | NodeJS | ExpressJS | NestJS | MongoDB |
            ReactJS | NextJS | Angular | NodeJS | ExpressJS | NestJS | MongoDB |
          </Typography>
          <Typography variant="caption" className="leading-4 line-clamp-1">
            3W • edited
          </Typography>
        </div>
      </div>
      <Typography variant="body2" className="px-4 pb-2">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab explicabo
        accusamus totam molestias doloremque beatae dolor veritatis magnam,
        eligendi asperiores delectus sed temporibus obcaecati maiores nisi cum
        saepe magni reprehenderit.
      </Typography>
      <div className="min-h-125 flex items-center bg-blue-50 px-2">
        <Image
          src="/next.svg"
          alt="NextJS"
          width={500}
          height={500}
          className="w-full object-contains h-auto"
        />
      </div>
      <div className="p-4 pb-0">
        <div className="flex border-t border-black/10">
          {postButtons.map((item, index) => {
            const Icon = item.icon;
            return (
              <Button
                key={index}
                startIcon={<Icon />}
                className="flex-1 py-3 capitalize text-sm font-medium text-zinc-600"
              >
                {item.lable}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
});

const Feed: React.FC = memo(() => {
  return (
    <div className="space-y-2">
      <UploadPost />
      <div className="space-y-2">
        <Post />
        <Post />
        <Post />
        <Post />
        <Post />
      </div>
    </div>
  );
});

export default Feed;
