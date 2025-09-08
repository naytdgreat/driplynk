"use client";

import "../../../../../../src/styles/styles.css";
import { useState, useEffect, act } from "react";

import { useDispatch, useSelector } from "react-redux";
import { setActiveProfileTab } from "@/redux/actions/uiActions";
import {
  selectActiveProfileTab,
  selectActiveProfileContent,
} from "@/redux/selectors/uiSelectors";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Toast, useToast } from "@/hooks/toast";

import AdminNavigation from "../../../../../../components/admin/navigation/adminNavigation";
import AdminSidebar from "../../../../../../components/admin/sidebar/sidebar";
import AdminProfileSidebar from "../../../../../../components/admin/settings/sidebars/profileSidebar";
import ProfileEdit from "../../../../../../components/ui/profile/contents/profileEdit";
import AdminProfileEdit from "../../../../../../components/admin/settings/content/profile/profileEdit";
import { PiPlusLight } from "react-icons/pi";
import { SlOptionsVertical } from "react-icons/sl";
import AdminCard from "../../../../../../components/admin/adminCard";
import api from "@/api/api";
import AddSubAdmin from "../../../../../../components/admin/addSubAdmin";

const EditProfile = () => {
  const { toasts, addToast, removeToast } = useToast();
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  // Rest of your code...
  const [showAdd, setShowAdd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/dashboard/users", {
        params: { role: "sub_admin" },
      });
      const retrievedData = response?.data?.data || [];
      setUsers(retrievedData.users);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      if (error.response.data.statusCode === 404) {
        setUsers([]);
      }
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSuccessfulAdd = () => {
    setShowAdd(false);
    fetchUsers();
  };

  const deleteCart = async (userId) => {
    try {
      const response = await api.delete(`/dashboard/sub-admin/${userId}`);
      if (response.data.statusCode === 200) {
        return true;
      }
    } catch (error) {
      console.error("Failed to delete", error);
      return false;
      //show login modal
    }
  };

  const handleDeleteSubAdmin = (id) => {
    if (deleteCart(id)) {
      addToast("Sub-Admin Deleted", { type: "success" });
      setTimeout(() => {
        fetchUsers();
      }, 1500);
    } else {
      addToast("Unable to delete user", {
        type: "error",
      });
    }
  };

  return (
    <div className="admin">
      <AdminSidebar />
      <main>
        <AdminNavigation />
        <div className="content">
          <div className="top-head">
            <div className="left">
              <h2>Settings</h2>
              <span>Personalize your account</span>
            </div>
          </div>
          <div className="profile-tabs admin">
            <div className="container">
              <div className="active">Profile</div>
              <div
                onClick={() => router.push("/admin/settings/account")}
                className=""
              >
                Account Settings
              </div>
              <div
                onClick={() => router.push("/admin/settings/information")}
                className=""
              >
                Information
              </div>
            </div>
          </div>
          <div style={{ padding: "0px" }} className="pro-content">
            <div className="sidebar-stage">
              <AdminProfileSidebar />
            </div>
            <div className="content-stage">
              <div className="sub-admin">
                <header>
                  <h4>Sub-Admins</h4>
                  <button onClick={() => setShowAdd(true)}>
                    <PiPlusLight />
                    <span>Create Sub-Admin</span>
                  </button>
                </header>
                <div>
                  {loading ? (
                    <div
                      style={{ backgroundColor: "transparent", color: "black" }}
                    >
                      Loading
                    </div>
                  ) : users.length > 0 ? (
                    users.map((user) => {
                      return (
                        <AdminCard
                          key={user.id}
                          user={user}
                          onDelete={() => handleDeleteSubAdmin(user.id)}
                        />
                      );
                    })
                  ) : (
                    <div
                      style={{ backgroundColor: "transparent", color: "black" }}
                    >
                      No Sub-Admins to display
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {showAdd && (
        <AddSubAdmin
          onSuccess={() => handleSuccessfulAdd()}
          onClose={() => setShowAdd(false)}
        />
      )}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default EditProfile;
