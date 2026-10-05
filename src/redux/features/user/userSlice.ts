import { auth } from "@/src/lib/firebaseConfig";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  GoogleAuthProvider,
  // signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";


const initialState = {
  user: {
    name: "",
    email: "",
    photo: "",
    uid: "",
  },
  name:"",
  email:"",
  isLoading: false,
  isError: false,
  error: "",
  status: "",
};
// export const createUser =createAsyncThunk(
//   'userSlice/createUser',
//   async ({name,email,password}) => {
//    const data = await createUserWithEmailAndPassword(auth,email, password)
//     await updateProfile(auth.currentUser,{
//     displayName:name,
//    })

//     return {
//       name: data?.user?.displayName,
//       email: data?.user?.email
//     }
//   }
// )

// userSlice.ts
export const signInWithGoogle = createAsyncThunk(
  "user/signInWithGoogle",
  async (
    {type,googleLog,}: { type: "user" | "coach"; googleLog: (data: unknown) => void},
    thunkAPI
  ) => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result?.user;
      const idToken = await user?.getIdToken();

      const userData = {
        idToken,
        userType: type,
      };

      await googleLog(userData); // ✅ use passed function
      
      return {
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
        uid: user.uid,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);


// export const loginUser = createAsyncThunk(
//   "userSlice/loginUser",
//   async ({ email, password }:{email:string,password}) => {
//     const data = await signInWithGoogle(auth, email, password);
//     console.log(data, "from loginUSer");
//     return {
//       name: data?.user?.displayName,
//       email: data?.user?.email,
//     };
//   }
// );

const userSlice = createSlice({
  name: "userSlice",
  initialState,
  reducers: {
    logOut: (state) => {
      signOut(auth);
      state.name = "";
      state.email = "";
      state.isLoading = false;
      state.isError = false;
      state.error = "";
    },
  },
  extraReducers: (builder) => {
    builder
      //for Existing user:
      // .addCase(loginUser.pending, (state) => {
      //   state.name = "";
      //   state.email = "";
      //   state.isLoading = true;
      //   state.isError = false;
      //   state.error = "";
      // })
      // .addCase(loginUser.fulfilled, (state, action) => {
      //   state.name = action?.payload?.name;
      //   state.email = action?.payload?.email;
      //   state.isLoading = false;
      //   state.isError = false;
      //   state.error = "";
      // })
      // .addCase(loginUser.rejected, (state, action) => {
      //   state.name = "";
      //   state.email = "";
      //   state.isLoading = false;
      //   state.isError = true;
      //   state.error = action?.error?.message;
      // })
      //login with gmail:
      .addCase(signInWithGoogle.pending, (state) => {
      state.isLoading = true;
      state.status = "loading";
    })
    .addCase(signInWithGoogle.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isLoading = false;
      state.isError = false;
      state.status = "success";
    })
    .addCase(signInWithGoogle.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.error = action.payload as string;
      state.status = "error";
    });
  },
});

export const { logOut } = userSlice.actions;
export default userSlice.reducer;
