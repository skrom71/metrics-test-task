"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useForm } from "react-hook-form";
import { GeneralMetric } from "@/types";

type Props = {
  selectedMetric: GeneralMetric;
  handleUpdate: (data: GeneralMetric) => void;
  onClose: () => void;
};

export default function UpdateMetricPopup({
  selectedMetric,
  handleUpdate,
  onClose,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GeneralMetric>({
    defaultValues: selectedMetric,
  });

  const onSubmit = (data: GeneralMetric) => {
    handleUpdate(data);
    reset();
  };

  return (
    <Dialog.Root open>
      <Dialog.Portal>
        <Dialog.Overlay
          onClick={onClose}
          className="fixed inset-0 bg-black/50"
        />
        <Dialog.Content className="fixed top-1/2 left-1/2 w-[320px] max-w-full -translate-x-1/2 -translate-y-1/2 bg-white p-6 shadow-lg">
          <Dialog.Title className="text-lg font-semibold mb-4">
            Update Metric
          </Dialog.Title>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex flex-col">
              <label className="mb-1 font-medium">Metric Type</label>{" "}
              <input
                type="text"
                tabIndex={-1}
                value={selectedMetric.metricType}
                readOnly
                className="border p-2 bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Value</label>
              <input
                tabIndex={-1}
                type="number"
                {...register("current", { valueAsNumber: true })}
                className="border p-2"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Change</label>
              <input
                tabIndex={-1}
                type="number"
                {...register("change", { valueAsNumber: true })}
                className="border p-2"
              />
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
