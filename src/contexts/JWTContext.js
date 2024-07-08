import PropTypes from "prop-types";
import { createContext, useEffect, useReducer } from "react";
import { createNull } from "typescript";
// utils
import axios from "../utils/axios";
import { isValidToken, setSession } from "../utils/jwt";

// ----------------------------------------------------------------------

const initialState = {
  isAuthenticated: false,
  isInitialized: false,
  ID: createNull,
  empID: createNull,
};

const handlers = {
  INITIALIZE: (state, action) => {
    const { isAuthenticated, ID, empID } = action.payload;
    return {
      ...state,
      isAuthenticated,
      isInitialized: true,
      ID,
      empID,
    };
  },
  LOGIN: (state, action) => {
    const { ID, empID } = action.payload;

    return {
      ...state,
      isAuthenticated: true,
      ID,
      empID,
    };
  },
  LOGOUT: (state) => ({
    ...state,
    isAuthenticated: false,
    ID: null,
    empID: null,
  }),
};

const reducer = (state, action) =>
  handlers[action.type] ? handlers[action.type](state, action) : state;

const AuthContext = createContext({
  ...initialState,
  method: "jwt",
  login: () => Promise.resolve(),
  logout: () => Promise.resolve(),
  register: () => Promise.resolve(),
});

// ----------------------------------------------------------------------

AuthProvider.propTypes = {
  children: PropTypes.node,
};

function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const initialize = async () => {
      try {
        const accessToken = localStorage.getItem("accessToken");

        if (accessToken && isValidToken(accessToken)) {
          setSession(accessToken);

          const { ID } = localStorage.getItem("ID");
          const { empID } = localStorage.getItem("empID");

          dispatch({
            type: "INITIALIZE",
            payload: {
              isAuthenticated: true,
              empID,
              ID,
            },
          });
        } else {
          dispatch({
            type: "INITIALIZE",
            payload: {
              isAuthenticated: false,
              user: null,
            },
          });
        }
      } catch (err) {
        console.error(err);
        dispatch({
          type: "INITIALIZE",
          payload: {
            isAuthenticated: false,
            user: null,
          },
        });
      }
    };

    initialize();
  }, []);

  const login = async (mobileNo, password) => {
    const response = await axios.post(
      "http://139.59.44.201:8080/api/auth/signin",
      {
        mobileNo,
        password,
      }
    );
    const { jwt, ID, empID } = response.data;
    setSession(jwt);
    localStorage.setItem("ID", ID);

    localStorage.setItem("empID", empID);
    dispatch({
      type: "LOGIN",
      payload: {
        ID,
        empID,
      },
    });
  };

  // const register = async (email, password, firstName, lastName) => {
  //   const response = await axios.post('/api/account/register', {
  //     email,
  //     password,
  //     firstName,
  //     lastName,
  //   });
  //   const { accessToken, empID, ID } = response.data;

  //   localStorage.setItem('accessToken', accessToken);
  //   localStorage.setItem('ID', ID);
  //   localStorage.setItem('empID', empID);

  //   dispatch({
  //     type: 'REGISTER',
  //     payload: {
  //       user,
  //     },
  //   });
  // };

  const logout = async () => {
    setSession(null);

    dispatch({ type: "LOGOUT" });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        method: "jwt",
        login,
        logout,
        // register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };
