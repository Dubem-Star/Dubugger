import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TextTransition from "./TextTransition";
import Chatbox from "./Chatbox";
import InputBox from "./InputBox";
import SignIn from "./SignIn";
import AuthFeedback from "./plugins/AuthFeedback";

function Main(prop) {
  const [firstLetter, setFirstLetter] = useState("D");
  const [name, setName] = useState(null);
  const [show, setShow] = useState(false);
  function fillQuick(text) {
    document.getElementById("msgInput").value = text;
    document.getElementById("msgInput").focus();
  }

  const actionWords = [
    "Which line is giving you a <span class='bg-[linear-gradient(90deg,#6feb9f,#7dfcae,#0ee9b6)] bg-clip-text text-transparent'>Headache?",
    "Fixes error codes in <span class='bg-[linear-gradient(90deg,#6feb9f,#7dfcae,#0ee9b6)] bg-clip-text text-transparent'>minutes.",
    "Explains complex bugs <span class='bg-[linear-gradient(90deg,#6feb9f,#7dfcae,#0ee9b6)] bg-clip-text text-transparent'>instantly.",
  ];

  return (
    <>
      <div
        id="outerContainer"
        className="relative h-[100dvh] bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.018)_0px,rgba(255,255,255,0.018)_1px,transparent_1px,transparent_8px),linear-gradient(135deg,#0d0f1a_0%,#111827_50%,#0d0f1a_100%)]  overflow-hidden flex flex-col font-sans "
      >
        {/* ************NAVBAR SECTION******************** */}
        <div
          id="navbar"
          className="flex items-center justify-between px-5 py-3.5 border-b border-sky-400/20 bg-[rgba(13,15,26,0.8)] sticky top-0"
        >
          <div
            onClick={() => {
              prop.setIsSubmitted(false);
              prop.setEnterKey("home");
              prop.setMessages([]);
              localStorage.setItem("isSubmitted", "false");
              localStorage.setItem("messages", JSON.stringify([]));
            }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img
              src="/logos/dubugger_logo_transparent.png"
              className="w-5 h-5 flex items-center justify-center"
            />
            <span className="text-base font-semibold text-slate-200 tracking-wide">
              Dubugger
            </span>
          </div>
          <div
            className={`flex  items-center ${prop.isLoggedIn ? "gap-3" : "gap-2"}`}
          >
            {prop.isLoggedIn ? (
              <>
                <p className=" text-sky-200 bg-sky-400/15 border border-emerald-300/30 font-semibold w-5 h-5 cursor-pointer rounded-full flex items-center justify-center hover:bg-emerald-400/25 flex items-center text-[11px]">
                  {firstLetter}
                </p>
              </>
            ) : (
              <>
                <img
                  src="/icons/sign-in_icon.png"
                  title="sign-in"
                  onClick={() => prop.setShowSignIn(true)}
                  className="w-7 h-7 p-[6px] cursor-pointer rounded-full hover:bg-white/5"
                />
              </>
            )}

            <img
              src="/icons/sidebar_icon.png"
              title="open sidebar"
              onClick={() => alert("coming soon.")}
              className="w-7 h-7 p-[6px] cursor-pointer rounded-full hover:bg-white/5"
            />
          </div>
        </div>

        <SignIn
          setShowSignIn={prop.setShowSignIn}
          showSignIn={prop.showSignIn}
          setShowLogIn={prop.setShowLogIn}
          showLogIn={prop.showLogIn}
          messages={prop.messages}
          isLoggedIn={prop.isLoggedIn}
          setIsLoggedIn={prop.setIsLoggedIn}
          firstLetter={firstLetter}
          setFirstLetter={setFirstLetter}
          setName={setName}
          show={show}
          setShow={setShow}
        />

        <AuthFeedback show={show} setShow={setShow} name={name} />

        <AnimatePresence mode="wait">
          {!prop.isSubmitted ? (
            <>
              {/* ************HEADER TEXT SECTION******************** */}
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col items-center pt-10 justify-center px-6 pb-6 "
              >
                <div className="mt-[-90px] md:mt-[-50px] lg:mt-[0] w-full">
                  <div className="relative flex justify-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-white text-center leading-snug mb-3 md:mb-1.5 max-w-[500px] opacity-0">
                      Which line is giving you a Headache?
                    </h1>
                    <TextTransition
                      words={actionWords}
                      showSignIn={prop.showSignIn}
                      setshowSignIn={prop.setShowSignIn}
                    />
                  </div>

                  <p className="text-[13px] text-slate-500 text-center mb-8 mt-5 md:mt-5 mx-auto leading-relaxed max-w-[360px]">
                    Paste your error below. Dubby will explain it, fix it, and
                    make sure it never haunts you again.
                  </p>
                  {/* ************LOADING STATE******************** */}
                  <div
                    className="w-full w-[390px] md:w-[500px] mb-4 loading-bar  mx-auto"
                    id="loadingBar"
                  >
                    <img
                      src="/logos/dubugger_logo_filled.png"
                      className="w-7 prompt-loader"
                    />
                  </div>
                  {/* ************TEXT AREA SECTION******************** */}
                  <InputBox
                    isInputValue={prop.isInputValue}
                    setIsInputValue={prop.setIsInputValue}
                    handleSend={prop.handleSend}
                    isLoading={prop.isLoading}
                    setIsLoading={prop.setIsLoading}
                  />
                </div>
              </motion.div>
            </>
          ) : (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Chatbox
                isInputValue={prop.isInputValue}
                setIsInputValue={prop.setIsInputValue}
                handleSend={prop.handleSend}
                messages={prop.messages}
                setMessages={prop.setMessages}
                enterKey={prop.enterKey}
                setEnterKey={prop.setEnterKey}
                isLoading={prop.isLoading}
                setIsLoading={prop.setIsLoading}
                abortController={prop.abortController}
                setAbortController={prop.setAbortController}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default Main;
