import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LogIn, LogOut, Bell, BellOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const UserMenu = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    if (user) {
      supabase
        .from("profiles")
        .select("notifications_enabled")
        .eq("user_id", user.id)
        .single()
        .then(({ data }) => {
          if (data) setNotificationsEnabled(data.notifications_enabled);
        });
    }
  }, [user]);

  const toggleNotifications = async () => {
    if (!user) return;
    const newValue = !notificationsEnabled;
    const { error } = await supabase
      .from("profiles")
      .update({ notifications_enabled: newValue })
      .eq("user_id", user.id);

    if (error) {
      toast.error("Failed to update notifications");
    } else {
      setNotificationsEnabled(newValue);
      toast.success(newValue ? "Notifications enabled" : "Notifications disabled");
    }
  };

  if (!user) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => navigate("/auth")}
        className="gap-2"
      >
        <LogIn className="w-4 h-4" />
        Sign In
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleNotifications}
        title={notificationsEnabled ? "Disable notifications" : "Enable notifications"}
      >
        {notificationsEnabled ? (
          <Bell className="w-4 h-4 text-accent" />
        ) : (
          <BellOff className="w-4 h-4 text-muted-foreground" />
        )}
      </Button>
      <span className="text-xs text-muted-foreground font-body hidden sm:inline">
        {user.email}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={async () => {
          await signOut();
          toast.success("Signed out");
        }}
        title="Sign out"
      >
        <LogOut className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default UserMenu;
