-- DDL の正本。マイグレーションツールが読むファイルを、そのままドキュメントに取り込む想定。

-- #region members
CREATE TABLE members (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      varchar(255) NOT NULL UNIQUE,
  name       varchar(100) NOT NULL,
  status     varchar(20)  NOT NULL DEFAULT 'active',
  created_at timestamptz  NOT NULL DEFAULT now(),
  updated_at timestamptz  NOT NULL DEFAULT now()
);
-- #endregion members

-- #region orders
CREATE TABLE orders (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  member_id    bigint      NOT NULL REFERENCES members (id),
  status       varchar(20) NOT NULL DEFAULT 'received',
  total_amount integer     NOT NULL DEFAULT 0,
  ordered_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX orders_member_id_idx ON orders (member_id);
-- #endregion orders
