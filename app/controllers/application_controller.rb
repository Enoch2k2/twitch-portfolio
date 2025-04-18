class ApplicationController < ActionController::API


  def unauthenticated_only
    if is_logged_in?
      render json: { error: "You are not authorized to view this page" }, status: 401
    end
  end

  def authenticated_only
    if !is_logged_in?
      render json: { error: "You are not authorized to view this page" }, status: 401
    end
  end

  def is_logged_in?
    !!session[:user_id]
  end

  def current_user
    User.find_by_id(session[:user_id]) if is_logged_in?
  end
end
