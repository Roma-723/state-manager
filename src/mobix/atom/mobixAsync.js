import { makeAutoObservable } from "mobx";





class MobixAsync {

    data = []
    API = "https://695e01c42556fd22f677041a.mockapi.io/Application"
    constructor() {
        makeAutoObservable(this)
    }

    async getUser() {
        try {
            const res = await fetch(this.API)
            const json = await res.json()
            this.data = json
        } catch (error) {
            console.error(error);

        }
    }

    async deleteUser(id) {
        try {
            await fetch(`${this.API}/${id}`, {
                method: "DELETE"
            })
            this.getUser()
        } catch (error) {
            console.error(error);

        }
    }
    async checkUser(e) {
        try {
            await fetch(`${this.API}/${e.id}`, {
                method: "PUT",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({ ...e, status: !e.status })
            })
            this.getUser()
        } catch (error) {
            console.error(error);

        }
    }
    async addUser({ nameAdd, emailAdd, imgAdd }) {
        try {
            await fetch(this.API, {
                method: "POST",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({
                    name: nameAdd,
                    email: emailAdd,
                    img: imgAdd,
                    status: false
                }),

            })
            this.getUser()
        } catch (error) {
            console.error(error);

        }
    }
    async editUser({ nameEdit, emailEdit, imgEdit, idx }) {
        try {
            await fetch(`${this.API}/${idx}`, {
                method: "PUT",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({
                    name: nameEdit,
                    email: emailEdit,
                    img: imgEdit,
                }),

            })
            this.getUser()
        } catch (error) {
            console.error(error);

        }
    }

    async getById(id) {
        try {
            const res = await fetch(`${this.API}/${id}`)
            const json = await res.json()
            return json
        } catch (error) {

        }
    }




}

export const mobixAsync = new MobixAsync()