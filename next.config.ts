import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 이력서 파일 이름을 바꿨다. 예전에 공유한 /resume.pdf 링크도 새 파일로 이어지게 한다
  async redirects() {
    return [{ source: "/resume.pdf", destination: encodeURI("/이력서_김헌영.pdf"), permanent: true }];
  },
};

export default nextConfig;
