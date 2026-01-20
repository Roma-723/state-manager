import React, { useState } from "react";
import useZustandSync from "../../zustand/zustandSync";
import { Button, Switch, Input } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const ZustandSync = () => {
  const {
    data,
    addUser,
    deleteUser,
    editUser,
    checkUser,
  } = useZustandSync();

  const [nameAdd, setNameAdd] = useState("");
  const [emailAdd, setEmailAdd] = useState("");

  const [nameEdit, setNameEdit] = useState("");
  const [emailEdit, setEmailEdit] = useState("");
  const [modalEdit, setModalEdit] = useState(false);
  const [idx, setIdx] = useState(null);

  const navigate = useNavigate();

  function handleOpen(e) {
    setNameEdit(e.name);
    setEmailEdit(e.email);
    setIdx(e.id);
    setModalEdit(true);
  }

  function handleEdit() {
    editUser(idx, nameEdit, emailEdit);
    setModalEdit(false);
  }

  return (
    <div>
      {/* ADD */}
      <div>
        <Input
          value={nameAdd}
          onChange={(e) => setNameAdd(e.target.value)}
          size="large"
          placeholder="name"
          prefix={<UserOutlined />}
        />
        <Input
          size="large"
          value={emailAdd}
          onChange={(e) => setEmailAdd(e.target.value)}
          placeholder="email"
          prefix={<UserOutlined />}
        />
        <button
          className="w-373 rounded-[5px] text-white mt-3 mb-10 h-7 bg-blue-800"
          onClick={() => {
            addUser({ name: nameAdd, email: emailAdd });
            setNameAdd("");
            setEmailAdd("");
          }}
        >
          add
        </button>
      </div>

      {/* MODAL EDIT */}
      {modalEdit && (
        <div className="bg-white shadow w-70 h-50 rounded-2xl ml-150">
          <p className="text-2xl text-center mt-5 font-bold">
            Edit User
          </p>

          <input
            className="border-2 pl-3 h-10 rounded-[5px] w-60 ml-5 mt-2"
            value={nameEdit}
            onChange={(e) => setNameEdit(e.target.value)}
          />
          <input
            className="border-2 pl-3 h-10 rounded-[5px] w-60 ml-5 mt-2"
            value={emailEdit}
            onChange={(e) => setEmailEdit(e.target.value)}
          />

          <button
            className="bg-red-600 text-white h-8 w-16 rounded-[5px] ml-5 mt-5"
            onClick={() => setModalEdit(false)}
          >
            cancel
          </button>

          <button
            className="bg-green-600 text-white h-8 w-16 rounded-[5px] ml-27"
            onClick={handleEdit}
          >
            edit
          </button>
        </div>
      )}

      {/* USERS */}
      <div className="flex flex-wrap justify-center gap-10">
        {data.map((e) => (
          <div key={e.id} className="shadow w-100 h-50 rounded-[5px]">
            <p className="text-2xl font-bold mt-5 text-center">
              {e.name}
            </p>
            <p className="text-gray-700 text-center text-xl">
              Email: {e.email}
            </p>

            <div className="flex mt-10 justify-center gap-3 items-center">
              <Button danger onClick={() => deleteUser(e.id)}>
                DELETE
              </Button>

              <Button onClick={() => handleOpen(e)}>
                EDIT
              </Button>

              <button
                className="bg-black text-white h-8 w-15 rounded-[5px]"
                onClick={() =>
                  navigate(`/getbyidsynczustand/${e.id}`)
                }
              >
                INFO
              </button>

              <Switch
                checked={e.status}
                onChange={() => checkUser(e.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ZustandSync;
