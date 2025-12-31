import { Card, CardContent, Avatar, Button } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import GroupsIcon from "@mui/icons-material/Groups";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import InsertInvitationIcon from "@mui/icons-material/InsertInvitation";
import { Link } from "@/components/next-components";
import { memo } from "react";

const menuItems = [
  { icon: BookmarkIcon, lable: "Saved items" },
  { icon: GroupsIcon, lable: "Groups" },
  { icon: NewspaperIcon, lable: "Newsletters" },
  { icon: InsertInvitationIcon, lable: "Events" },
];

const UserLeftProfile: React.FC = memo(() => {
  return (
    <div className="space-y-2 ">
      <Card className="border border-zinc-200 rounded-xl shadow-none bg-white">
        <div className="h-14 bg-blue-600" />
        <CardContent className="pt-0 pb-4">
          <Avatar
            src="/avatar.jpg"
            sx={{ width: 72, height: 72 }}
            className="-mt-9 border-2 border-white"
          />

          <h2 className="mt-2 font-semibold text-lg">
            Dhruv Parmar <VerifiedIcon className="text-blue-600" />
          </h2>

          <p className="text-sm text-gray-600 leading-4 mt-1">
            ReactJS | NextJS | Angular | NodeJS | ExpressJS | NestJS | MongoDB |
            …
          </p>

          <p className="text-sm text-gray-500 mt-1">India</p>
        </CardContent>
      </Card>
      <Card className="max-sm:hidden border border-zinc-200 rounded-xl shadow-none">
        <CardContent className="pb-4 text-sm">
          <div className="flex justify-between items-center">
            <span>Profile viewers</span>
            <span className="text-blue-600 font-semibold">46</span>
          </div>

          <span
            role="button"
            className="text-left mt-2 block cursor-pointer hover:text-blue-600"
          >
            View all analytics
          </span>
        </CardContent>
      </Card>
      <Card className="max-sm:hidden border border-zinc-200 rounded-xl shadow-none">
        <CardContent className="px-3 pb-4 text-sm flex flex-col">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Button
                key={index}
                component={Link}
                href="#"
                startIcon={<Icon />}
                className="justify-start text-black/80 capitalize text-xs hover:underline"
              >
                {item.lable}
              </Button>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
});

export default UserLeftProfile;
