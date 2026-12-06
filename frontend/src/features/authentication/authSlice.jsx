import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchCurrentUser = createAsyncThunk (
    "auth/fetchCurrentUser",
async (_, thunkAPI) => {

    try {
        const response = await fetch("http://localhost:4000/api/products",{
             method: "GET",
            credencials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            return thunkAPI.rejectWithValue({
                status:response.status,
                message:data.message || "Session exired"
            })
        }

        return data.customer;

    } catch (error) {
        return thunkAPI.rejectWithValue({
            status:null,
            messasge: error.message || "unable to connect server"
        });
    }
}
);

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (credentials,thunkAPI) => {
        try {
              const response = await fetch("http://localhost:4000/api/login",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(credentials)
            });

            const data = await response.json();

         if (!response.ok) {
            return thunkAPI.rejectWithValue(data.messaeg || "Logout failed");
            }

            return data.customer;

             } catch (error) {
            return thunkAPI.rejectWithValue(error.message || "server error");
            
        }

    }
)



export const logoutUser = createAsyncThunk(
    "auth/logoutUser",
    async (_,thunkAPI) => {
        try {
            const response = await fetch("http://localhost:4000/api/logout", {
                method: "POST",
                credentials: "include",
        });

            const data = await response.json();

            if (!response.ok) {
                return thunkAPI.rejectWithValue(data.message || "Logout failed");
            }

            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message || "server error");
            
        }
    }
)

const userSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        isAuthenticated: false,
        status: "idle",
        error: null,
        logoutStatus: "idle",
        logoutError: null
    },
    reducers: {

    },

    extraReducers: (builder) => {
        builder
        .addCase(fetchCurrentUser.pending,(state) => {
            state.authState = "checking";
            state.authError = null;
        })
        .addCase(fetchCurrentUser.fulfilled, (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.authStatus = "authenticated";
            state.authError = null;
        })
        .addCase(fetchCurrentUser.rejected, (state, action) => {
            state.user = null;
            state.isAuthenticated = false;
            if (action.payload?.status === 401) {
                state.authStatus = "unauthenticated";
                state.authError = null;
            } else {
                state.authStatus = "failed";
                state.authError = action.payload?.message || action.error.message;
            }
        })
        .addCase(logoutUser.pending, (state) => {
            state.logoutStatus = "loading";
            state.logoutError = null;
        })
        .addCase(logoutUser.fulfilled, (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.authStatus = "unauthenticated";
            state.logoutStatus = "succeeded";
            state.logoutError = null;
        })
        .addCase(logoutUser.rejected, (state,action) => {
            state.logoutStatus = "failed";
            state.logoutError = action.payload || action.error.message;
        })
        .addCase(loginUser.pending, (state) => {
            state.status = "loading";
            state.error = null;
        })
        .addCase(loginUser.fulfilled, (state, action) => {
            state.user = action.payload;
            state.status = "succeeded";
            state.isAuthenticated = true;
            state.error = null;
        })
        .addCase(loginUser.rejected, (state, action) => {
            state.user = null;
            state.isAuthenticated = false;
            state.status = failed;
            state.error = action.payload || action.error.message;
            state.authStatus = "unauthenticated";
        })
    }
});


export default userSlice.reducer;


