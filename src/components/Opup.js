import React from 'react';
import "../css/bootstrap.min.css";
import "../css/styles.css";

function Opup() {
    return (
      <div>
        <nav className="navbar navbar-default navbar-inverse" role="navigation">
          <div className="container-fluid">
            <div className="collapse navbar-collapse" id="bs-example-navbar-collapse-1">
              <ul className="nav navbar-nav navbar-right">
                <li className="dropdown">
                  <a href="#" className="dropdown-toggle" data-toggle="dropdown">
                    <b>Login</b> <span className="caret"></span>
                  </a>
                  <ul id="login-dp" className="dropdown-menu">
                    <li>
                      <div className="row">
                        <div className="col-md-12">
                          <h1>Login</h1>
                          <form
                            className="form"
                            role="form"
                            method="post"
                            action="login"
                            acceptCharset="UTF-8"
                            id="login-nav"
                          >
                            <div className="form-group">
                              <label className="sr-only" htmlFor="exampleInputEmail2">
                                Email address
                              </label>
                              <input
                                type="email"
                                className="form-control"
                                id="exampleInputEmail2"
                                placeholder="Email address"
                                required
                              />
                            </div>
                            <div className="form-group">
                              <label className="sr-only" htmlFor="exampleInputPassword2">
                                Password
                              </label>
                              <input
                                type="password"
                                className="form-control"
                                id="exampleInputPassword2"
                                placeholder="Password"
                                required
                              />
                              <div className="help-block text-right">
                                <a href="">Forget the password?</a>
                              </div>
                            </div>
                            <div className="form-group">
                              <button type="submit" className="btn btn-primary btn-block">
                                Sign in
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </nav>
  
        {/* Include jQuery */}
        <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/2.1.3/jquery.min.js"></script>
        {/* Include Bootstrap JS */}
        <script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.4/js/bootstrap.min.js"></script>
      </div>
    );
  }
  
  export default Opup;