"use client";

import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";
import { redirect } from "next/navigation";
import { useState } from "react";
import { FaPenToSquare } from "react-icons/fa6";
import { toast } from "react-toastify";

export function UpdateModal({ destination }) {
  const [loading, setLoading] = useState(false);
  const {
    _id,
    destinationName,
    district,
    category,
    tourCost,
    duration,
    tourDate,
    imageUrl,
    description,
    rating,
  } = destination;

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const updatedDestination = Object.fromEntries(formData.entries());

    const res = await fetch(`http://localhost:5000/destinations/${_id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedDestination),
    });
    const data = await res.json();
    if (res.ok) {
      setLoading(false);
      toast.success("Destination updated successfully!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
      });
      redirect(`/destinations/${_id}`);
    } else {
      setLoading(false);
      alert("Failed to update destination: " + data.message);
    }
  };

  return (
    <Modal>
      <Button
        radius="xl"
        className="h-12 px-6 bg-linear-to-r from-emerald-500 to-green-500 text-white font-semibold shadow-lg shadow-emerald-200 hover:scale-[1.03] hover:from-emerald-600 hover:to-green-600 transition-all duration-300"
      >
        <FaPenToSquare className="text-sm" />
        Update Destination
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                <FaPenToSquare className="size-5" />
              </Modal.Icon>
              <Modal.Heading>Update Destination</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form className="flex flex-col gap-4" onSubmit={onSubmit}>
                  <TextField
                    className="w-full"
                    name="destinationName"
                    type="text"
                    defaultValue={destinationName}
                  >
                    <Label>Destination Name</Label>
                    <Input placeholder="Enter destination name" />
                  </TextField>
                  <TextField
                    className="w-full"
                    name="imageUrl"
                    type="text"
                    defaultValue={imageUrl}
                  >
                    <Label>Image URL</Label>
                    <Input placeholder="Enter image URL" />
                  </TextField>
                  <TextField
                    className="w-full"
                    name="duration"
                    type="text"
                    defaultValue={duration}
                  >
                    <Label>Duration</Label>
                    <Input placeholder="Enter duration" />
                  </TextField>
                  <TextField
                    className="w-full"
                    name="tourCost"
                    defaultValue={tourCost}
                  >
                    <Label>Tour Cost</Label>
                    <Input placeholder="Enter tour cost" />
                  </TextField>
                  <TextField
                    className="w-full"
                    name="description"
                    defaultValue={description}
                  >
                    <Label>Description</Label>
                    <Input placeholder="Enter description" />
                  </TextField>
                  <Modal.Footer>
                    <Button slot="close" variant="secondary">
                      Cancel
                    </Button>
                    <Button type="submit" slot="close">
                      {loading ? "Updating..." : "Update"}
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
