import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

import {
  Mail,
  Phone,
  Building2,
  MapPin,
  ShieldCheck,
  Pencil,
  Lock,
  UserCircle2,
} from "lucide-react";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

const stats = [
  { title: "Contests Managed", value: "42" },
  { title: "Problems Created", value: "318" },
  { title: "Participants", value: "12,548" },
  { title: "Years at CodeChef", value: "4" },
];

const activities = [
  "Created ICPC Regional Finals",
  "Updated Editorial for DPHARD8",
  "Leaderboard Frozen",
  "Restarted Judge Worker",
  "Contest Successfully Completed",
];

export default function ProfilePage() {
  const [activeAction, setActiveAction] = useState("");

const [profile, setProfile] = useState({
  name: "Ananya Kapoor",
  role: "Contest Director",
  email: "ananya@codechef.com",
  phone: "+91 9876543210",
  organization: "CodeChef",
  timezone: "Asia/Kolkata",
});
const [editProfile, setEditProfile] = useState(profile);
  return (
    <div className="mx-auto max-w-7xl space-y-8 p-8">

      {/* Header */}

      <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">

        <div className="flex flex-col items-center">

          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-primary/15">

            <UserCircle2 className="h-20 w-20 text-primary" />

          </div>

          <h1 className="mt-5 text-3xl font-bold">
  {profile.name}
</h1>

         <p className="text-muted-foreground">
  {profile.role}
</p>

          <div className="mt-4 flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-1 text-sm text-green-500">

            <ShieldCheck className="h-4 w-4" />

            Verified Administrator

          </div>

        </div>

      </div>

      {/* Stats */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >

            <p className="text-sm text-muted-foreground">
              {item.title}
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {item.value}
            </h2>

          </div>

        ))}

      </div>

      {/* Personal Info */}

      <div className="grid gap-8 lg:grid-cols-2">

        <div className="rounded-xl border border-border bg-card p-6">

          <h2 className="mb-5 text-xl font-semibold">
            Personal Information
          </h2>

          <div className="space-y-5">

            <InfoRow
              icon={<Mail className="h-4 w-4" />}
              label="Email"
              value={profile.email}
            />

            <InfoRow
              icon={<Phone className="h-4 w-4" />}
              label="Phone"
              value={profile.phone}
            />

            <InfoRow
              icon={<Building2 className="h-4 w-4" />}
              label="Organization"
              value={profile.organization}
            />

            <InfoRow
              icon={<MapPin className="h-4 w-4" />}
              label="Timezone"
              value={profile.timezone}
            />

          </div>

        </div>

        {/* Activity */}

        <div className="rounded-xl border border-border bg-card p-6">

          <h2 className="mb-5 text-xl font-semibold">
            Recent Activity
          </h2>

          <div className="space-y-4">

            {activities.map((activity) => (

              <div
                key={activity}
                className="flex items-center gap-3 rounded-lg border border-border p-3"
              >

                <div className="h-2.5 w-2.5 rounded-full bg-primary" />

                <span>{activity}</span>

              </div>

            ))}

          </div>

        </div>

      </div>

      

           <div className="rounded-xl border border-border bg-card p-6">

        <h2 className="mb-5 text-xl font-semibold">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-4">

          {/* Edit Profile */}

          <Dialog>
            <DialogTrigger asChild>

              <button
                onClick={() => setActiveAction("edit")}
                className={`flex items-center gap-2 rounded-lg px-5 py-3 transition ${
                  activeAction === "edit"
                    ? "bg-primary text-primary-foreground"
                    : "border border-border hover:bg-accent"
                }`}
              >
                <Pencil className="h-4 w-4" />
                Edit Profile
              </button>

            </DialogTrigger>

            <DialogContent className="sm:max-w-md">

              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>
              </DialogHeader>

              <div className="space-y-4">

                <div>
                  <Label>Name</Label>
<Input
value={editProfile.name}
onChange={(e)=>
setEditProfile({
...editProfile,
name:e.target.value
})
}
/>
                </div>

                <div>
                  <Label>Email</Label>
                 <Input
value={editProfile.email}
onChange={(e)=>
setEditProfile({
...editProfile,
email:e.target.value
})
}
/>
                </div>

                <div>
                  <Label>Phone</Label>
                 <Input
value={editProfile.phone}
onChange={(e)=>
setEditProfile({
...editProfile,
phone:e.target.value
})
}
/>
                </div>

                <div>
                  <Label>Organization</Label>
                 <Input
value={editProfile.organization}
onChange={(e)=>
setEditProfile({
...editProfile,
organization:e.target.value
})
}
/>
                </div>

              </div>

              <DialogFooter>

                <button
onClick={()=>{
setProfile(editProfile);
toast.success("Profile Updated Successfully");
}}
                  className="rounded-lg bg-primary px-4 py-2 text-white"
                >
                  Save Changes
                </button>

              </DialogFooter>

            </DialogContent>

          </Dialog>

          {/* Change Password */}

         <Dialog>
  <DialogTrigger asChild>
    <button
      onClick={() => setActiveAction("password")}
      className={`flex items-center gap-2 rounded-lg px-5 py-3 transition ${
        activeAction === "password"
          ? "bg-primary text-primary-foreground"
          : "border border-border hover:bg-accent"
      }`}
    >
      <Lock className="h-4 w-4" />
      Change Password
    </button>
  </DialogTrigger>

  <DialogContent className="sm:max-w-md">

    <DialogHeader>
      <DialogTitle>
        Change Password
      </DialogTitle>
    </DialogHeader>

    <div className="space-y-4">

      <div>
        <Label>Current Password</Label>
        <Input
          type="password"
          placeholder="Enter current password"
        />
      </div>

      <div>
        <Label>New Password</Label>
        <Input
          type="password"
          placeholder="Enter new password"
        />
      </div>

      <div>
        <Label>Confirm Password</Label>
        <Input
          type="password"
          placeholder="Confirm new password"
        />
      </div>

    </div>

    <DialogFooter>

      <button
        onClick={() =>
          toast.success("Password changed successfully")
        }
        className="rounded-lg bg-primary px-4 py-2 text-white"
      >
        Save Password
      </button>

    </DialogFooter>

  </DialogContent>

</Dialog>

          {/* Two Factor */}

          <button
            onClick={() => {
              setActiveAction("2fa");
              toast.success("Two-Factor Authentication Enabled");
            }}
            className={`rounded-lg px-5 py-3 transition ${
              activeAction === "2fa"
                ? "bg-primary text-primary-foreground"
                : "border border-border hover:bg-accent"
            }`}
          >
            Enable Two-Factor Authentication
          </button>

        </div>

      </div>

    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4">

      <div className="rounded-lg bg-primary/10 p-2 text-primary">
        {icon}
      </div>

      <div>
        <p className="text-sm text-muted-foreground">
          {label}
        </p>

        <p className="font-medium">
          {value}
        </p>
      </div>

    </div>
  );
}