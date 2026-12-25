import { useEffect } from "react";

function useMockTestLeaveConfirmation(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;

    const currentUrl = window.location.href;
    const guardState = {
      ...(window.history.state || {}),
      examSaathiMockTestGuard: true,
    };
    window.history.pushState(guardState, "", currentUrl);

    const handlePopState = () => {
      const leaveTest = window.confirm(
        "Mock test abhi complete nahi hua. Back jaane par current progress save nahi hogi. Kya aap test chhodna chahte hain?"
      );

      if (leaveTest) {
        window.removeEventListener("popstate", handlePopState);
        window.removeEventListener("beforeunload", handleBeforeUnload);
        window.history.back();
        return;
      }

      window.history.pushState(guardState, "", window.location.href);
    };

    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [enabled]);
}

export default useMockTestLeaveConfirmation;
