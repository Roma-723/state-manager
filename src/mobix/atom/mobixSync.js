import { makeAutoObservable } from "mobx";


class MobixSync {
    constructor() {
        makeAutoObservable(this)
    }

    data = [
        { id: 1, name: "Usufjon", email: "romajon@gmail.com", status: false },
        { id: 2, name: "MuhammadUmar", email: "romajon@gmail.com", status: false },
        { id: 3, name: "Abdulloh", email: "romajon@gmail.com", status: false },
        { id: 4, name: "Abubakr", email: "romajon@gmail.com", status: false },
    ]

    deleteUser(id) {
        this.data = this.data.filter((e) => e.id !== id)
    }
    checkUser(id) {
        this.data = this.data.map((e) => {
            if (e.id == id) {
                return {
                    ...e,
                    status: !e.status
                }
            }
            return e
        })
    }
    editUser({ nameEdit, emailEdit, idx }) {
        this.data = this.data.map((e) => {
            if (e.id == idx) {
                return {
                    ...e,
                    name: nameEdit,
                    email: emailEdit
                }
            }
            return e
        })
    }
    addUser({ nameAdd, emailAdd }) {
        this.data.push({
            id: Date.now(),
            name: nameAdd,
            email: emailAdd,
            status: false
        })
    }







}

export const mobixSync = new MobixSync()