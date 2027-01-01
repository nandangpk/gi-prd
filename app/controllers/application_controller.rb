class ApplicationController < ActionController::Base
  allow_browser versions: :modern

  before_action :authenticate_user!, unless: :devise_controller?
  layout :request_layout

  private

  def request_layout
    request.xhr? ? false : "application"
  end
end
