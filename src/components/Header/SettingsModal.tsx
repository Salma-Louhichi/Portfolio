"use client";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import Loading from "@components/Loading";
import { Modal } from "@components/Modal";
import React, { Suspense, useCallback } from "react";
import { appActions } from "@/redux/reducers/app";

const MoreModal = React.lazy(() => import("./MoreModal"));

const SettingsModal = () => {
  const dispatch = useAppDispatch();
  const showSettingsModal = useAppSelector(
    (state) => state.app.showSettingsModal
  );
  const toggleModal = useCallback(
    () => dispatch(appActions.toggleSettingsModal()),
    [dispatch]
  );
  return !showSettingsModal ? null : (
    <Modal className="md:!basis-4/5 lg:!basis-2/5 !overflow-hidden !max-h-[52vh] md:!max-h-[80%]">
      <Suspense fallback={<Loading />}>
        <MoreModal closeSelf={toggleModal} />
      </Suspense>
    </Modal>
  );
};

export default SettingsModal;
