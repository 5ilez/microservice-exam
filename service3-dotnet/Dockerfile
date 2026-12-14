FROM mcr.microsoft.com/dotnet/sdk:8.0
WORKDIR /app
COPY Service3.csproj ./
RUN dotnet restore
COPY . .
EXPOSE 8080
CMD ["dotnet", "run", "--urls", "http://0.0.0.0:8080"]
