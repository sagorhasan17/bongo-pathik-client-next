"use client";

import { authClient } from "@/lib/auth-client";
import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";
import { BiEdit, BiUser } from "react-icons/bi";
import { toast } from "react-toastify";

export function UpdateProfileModal({ userInfo }) {
  const onSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photoUrl = e.target.photoUrl.value;
    await authClient.updateUser({
      name: name,
      image: photoUrl,
    });
    toast.success("Profile updated successfully!", {
      autoClose: 2000,
      position: "top-center",
    });
  };
  return (
    <Modal>
      <Button className="bg-[#5271FF] text-white hover:bg-[#3f5ce0] rounded-xl px-5 shadow-lg shadow-[#5271FF]/30">
        <BiEdit className="size-5" /> Edit Profile
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                <BiUser className="size-5" />
              </Modal.Icon>
              <Modal.Heading>Update Profile</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <TextField
                    defaultValue={userInfo?.name || ""}
                    className="w-full"
                    name="name"
                    type="text"
                  >
                    <Label>Name</Label>
                    <Input placeholder="Enter your name" />
                  </TextField>
                  <TextField
                    defaultValue={userInfo?.image || ""}
                    className="w-full"
                    name="photoUrl"
                    type="text"
                  >
                    <Label>Photo URL</Label>
                    <Input placeholder="Enter the URL of your photo" />
                  </TextField>

                  <Modal.Footer>
                    <Button slot="close" variant="secondary">
                      Cancel
                    </Button>
                    <Button type="submit" slot="close">
                      Update Profile
                    </Button>
                  </Modal.Footer>
                </form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export default UpdateProfileModal;
